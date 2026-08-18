import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  subscribeToProcedure,
  subscribeToNotes,
  subscribeToComments,
  addImportantNote,
  addComment,
  addHistoryEntry,
  addActivity,
  updateProcedure,
  getHistoryForProcedure
} from '../firebase/db';
import { formatDate, formatDateTime, timeAgo, getNoteTypeClass, getNoteTypeIcon } from '../utils/helpers';

function renderMarkdown(text) {
  if (!text) return null;
  // Simple markdown-ish rendering
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let inList = false;

  const flushList = () => {
    if (listItems.length) {
      elements.push(<ul key={'ul-' + elements.length}>{listItems.map((li, i) => <li key={i}>{li}</li>)}</ul>);
      listItems = [];
      inList = false;
    }
  };

  lines.forEach((line, idx) => {
    if (line.startsWith('## ')) {
      flushList();
      elements.push(<h2 key={idx}>{line.slice(3)}</h2>);
    } else if (line.startsWith('### ')) {
      flushList();
      elements.push(<h3 key={idx}>{line.slice(4)}</h3>);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      inList = true;
      listItems.push(line.slice(2));
    } else if (line.match(/^\d+\.\s/)) {
      inList = true;
      listItems.push(line.replace(/^\d+\.\s/, ''));
    } else if (line.trim() === '') {
      flushList();
    } else {
      flushList();
      // bold **text**
      const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return part;
      });
      elements.push(<p key={idx}>{parts}</p>);
    }
  });
  flushList();
  return elements;
}

export default function ProcedureDetail() {
  const { id } = useParams();
  const [proc, setProc] = useState(null);
  const [notes, setNotes] = useState([]);
  const [comments, setComments] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteType, setNoteType] = useState('Process Rule');
  const [noteName, setNoteName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentName, setCommentName] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [toast, setToast] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const u1 = subscribeToProcedure(id, (p) => { setProc(p); setLoading(false); });
    const u2 = subscribeToNotes(id, setNotes);
    const u3 = subscribeToComments(id, setComments);
    getHistoryForProcedure(id).then(setHistory).catch(() => {});
    return () => { u1(); u2(); u3(); };
  }, [id]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim() || !noteName.trim()) return;
    setSaving(true);
    try {
      const now = Date.now();
      await addImportantNote(id, {
        text: noteText.trim(),
        type: noteType,
        source: 'Employee',
        official: false,
        createdAt: now,
        createdBy: noteName.trim()
      });
      await updateProcedure(id, {
        lastUpdatedAt: now,
        lastUpdatedBy: noteName.trim(),
        noteCount: (proc?.noteCount || 0) + 1
      });
      await addHistoryEntry(id, {
        timestamp: now,
        user: noteName.trim(),
        action: 'Added an Important Note',
        detail: noteText.trim().slice(0, 100)
      });
      await addActivity({
        timestamp: now,
        user: noteName.trim(),
        message: `${noteName.trim()} added an Important Note to ${proc?.title || id}`,
        procedureId: id
      });
      setNoteText('');
      setShowNoteForm(false);
      showToast('Important Note added successfully.');
      getHistoryForProcedure(id).then(setHistory);
    } catch (err) {
      showToast('Unable to save note. ' + err.message, 'error');
    }
    setSaving(false);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || !commentName.trim()) return;
    setSaving(true);
    try {
      const now = Date.now();
      await addComment(id, {
        text: commentText.trim(),
        author: commentName.trim(),
        createdAt: now,
        parentId: replyTo || null
      });
      await updateProcedure(id, {
        lastUpdatedAt: now,
        lastUpdatedBy: commentName.trim(),
        commentCount: (proc?.commentCount || 0) + 1
      });
      await addActivity({
        timestamp: now,
        user: commentName.trim(),
        message: `${commentName.trim()} ${replyTo ? 'replied on' : 'commented on'} ${proc?.title || id}`,
        procedureId: id
      });
      setCommentText('');
      setReplyTo(null);
      setShowCommentForm(false);
      showToast('Comment posted successfully.');
    } catch (err) {
      showToast('Unable to post comment. ' + err.message, 'error');
    }
    setSaving(false);
  };

  if (loading) return <div className="loading"><div className="spinner" /><br />Loading procedure...</div>;
  if (!proc) return <div className="empty">Procedure not found. <Link to="/procedures">Back to list</Link></div>;

  const topComments = comments.filter((c) => !c.parentId);
  const getReplies = (parentId) => comments.filter((c) => c.parentId === parentId);

  return (
    <>
      {toast && <div className="toast-container"><div className={'toast ' + toast.type}>{toast.msg}</div></div>}

      <div className="proc-header">
        <div style={{ marginBottom: '.5rem' }}>
          <Link to="/procedures" style={{ fontSize: '.875rem' }}>← All Procedures</Link>
        </div>
        <h1>{proc.title}</h1>
        <div className="proc-meta-row">
          <span className="category-badge">{proc.category || 'General'}</span>
          <span>Last Updated: {formatDate(proc.lastUpdatedAt)}</span>
          <span>Updated By: {proc.lastUpdatedBy || 'System'}</span>
          {proc.employeeCreated && <span className="employee-badge">Employee Created</span>}
        </div>
        {proc.tags && proc.tags.length > 0 && (
          <div className="tags">
            {proc.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        )}
        <div style={{ marginTop: '1rem', display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
          <Link to={`/procedure/${id}/edit`} className="btn btn-secondary btn-sm">Edit Procedure</Link>
          <button className="btn btn-primary btn-sm" onClick={() => setShowNoteForm(!showNoteForm)}>+ Add Important Note</button>
        </div>
      </div>

      {proc.description && (
        <div className="panel">
          <h2>Description</h2>
          <p>{proc.description}</p>
        </div>
      )}

      <div className="panel">
        <h2>📋 Official Procedure</h2>
        <div className="official-content">
          {renderMarkdown(proc.content)}
        </div>
        {proc.steps && proc.steps.length > 0 && (
          <>
            <h3 style={{ marginTop: '1.5rem' }}>Step-by-Step</h3>
            <ol className="steps-list">
              {proc.steps.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </>
        )}
        <div className="source-info">
          Source: {proc.source || 'ALAW Process Manual 2026'}
          {proc.sourcePages && proc.sourcePages.length > 0 && (
            <> · Page{proc.sourcePages.length > 1 ? 's' : ''}: {proc.sourcePages.join(', ')}</>
          )}
        </div>
      </div>

      <div className="panel">
        <h2>⚠ Important Notes ({notes.length})</h2>
        {showNoteForm && (
          <form onSubmit={handleAddNote} style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f7fafc', borderRadius: 8 }}>
            <div className="form-group">
              <label>Your Name</label>
              <input value={noteName} onChange={(e) => setNoteName(e.target.value)} required placeholder="Enter your name" />
            </div>
            <div className="form-group">
              <label>Important Note</label>
              <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} required placeholder="Enter the note..." />
            </div>
            <div className="form-group">
              <label>Type</label>
              <select value={noteType} onChange={(e) => setNoteType(e.target.value)}>
                <option>Critical</option>
                <option>Warning</option>
                <option>Reminder</option>
                <option>Client-Specific</option>
                <option>Process Rule</option>
                <option>Information</option>
              </select>
            </div>
            <p style={{ fontSize: '.8rem', color: 'var(--muted)', marginBottom: '.75rem' }}>Your name will be visible to other employees.</p>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Submit Note'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowNoteForm(false)}>Cancel</button>
            </div>
          </form>
        )}
        {notes.length === 0 ? (
          <p className="empty">No important notes yet.</p>
        ) : (
          notes
            .sort((a, b) => (b.official ? 1 : 0) - (a.official ? 1 : 0) || (a.createdAt || 0) - (b.createdAt || 0))
            .map((n) => (
              <div key={n.id} className={'note-item ' + getNoteTypeClass(n.type)}>
                <div className="note-header">
                  <span>{getNoteTypeIcon(n.type)} {n.type || 'Note'}</span>
                  {n.official ? <span className="official-badge">Official</span> : <span className="employee-badge">Employee</span>}
                  <span>· {n.createdBy || 'System'} · {formatDateTime(n.createdAt)}</span>
                </div>
                <div className="note-text">{n.text}</div>
              </div>
            ))
        )}
      </div>

      <div className="panel">
        <h2>💬 Questions &amp; Discussion ({comments.length})</h2>
        <button className="btn btn-primary btn-sm" style={{ marginBottom: '1rem' }} onClick={() => { setShowCommentForm(!showCommentForm); setReplyTo(null); }}>
          {showCommentForm ? 'Cancel' : 'Post a Comment'}
        </button>
        {showCommentForm && (
          <form onSubmit={handleAddComment} style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f7fafc', borderRadius: 8 }}>
            {replyTo && <p style={{ fontSize: '.85rem', marginBottom: '.5rem' }}>Replying to a comment… <button type="button" onClick={() => setReplyTo(null)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>Cancel reply</button></p>}
            <div className="form-group">
              <label>Your Name</label>
              <input value={commentName} onChange={(e) => setCommentName(e.target.value)} required placeholder="Enter your name" />
            </div>
            <div className="form-group">
              <label>Your Question / Comment</label>
              <textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} required placeholder="Ask a question or leave a comment..." />
            </div>
            <p style={{ fontSize: '.8rem', color: 'var(--muted)', marginBottom: '.75rem' }}>Your name will be visible to other employees. Comments do not automatically change the official procedure.</p>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Posting...' : 'Post Comment'}</button>
            </div>
          </form>
        )}
        {topComments.length === 0 ? (
          <p className="empty">No discussion yet. Be the first to ask a question.</p>
        ) : (
          topComments
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
            .map((c) => (
              <div key={c.id} className="comment">
                <div className="comment-header">
                  <span className="comment-author">{c.author}</span>
                  <span className="comment-time">{timeAgo(c.createdAt)}</span>
                </div>
                <div className="comment-body">{c.text}</div>
                <div className="comment-actions">
                  <button onClick={() => { setReplyTo(c.id); setShowCommentForm(true); }}>Reply</button>
                </div>
                {getReplies(c.id).length > 0 && (
                  <div className="replies">
                    {getReplies(c.id).map((r) => (
                      <div key={r.id} className="comment">
                        <div className="comment-header">
                          <span className="comment-author">{r.author}</span>
                          <span className="comment-time">{timeAgo(r.createdAt)}</span>
                        </div>
                        <div className="comment-body">{r.text}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
        )}
      </div>

      <div className="panel">
        <h2>📜 Update History</h2>
        {history.length === 0 ? (
          <p className="empty">No history recorded yet.</p>
        ) : (
          history.map((h) => (
            <div key={h.id} className="history-item">
              <strong>{formatDateTime(h.timestamp)}</strong> — {h.user}: {h.action}
              {h.detail && <div style={{ color: 'var(--muted)', fontSize: '.85rem' }}>{h.detail}</div>}
            </div>
          ))
        )}
      </div>
    </>
  );
}
