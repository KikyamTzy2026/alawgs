import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProcedure, updateProcedure, addHistoryEntry, addActivity } from '../firebase/db';

export default function EditProcedure() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proc, setProc] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [updatedBy, setUpdatedBy] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getProcedure(id).then((p) => {
      if (p) {
        setProc(p);
        setTitle(p.title || '');
        setDescription(p.description || '');
        setCategory(p.category || '');
        setTags((p.tags || []).join(', '));
        setContent(p.content || '');
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!updatedBy.trim()) return;
    setSaving(true);
    setError('');
    try {
      const now = Date.now();
      await updateProcedure(id, {
        title: title.trim(),
        description: description.trim(),
        category: category.trim() || 'General',
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        content: content.trim(),
        lastUpdatedAt: now,
        lastUpdatedBy: updatedBy.trim()
      });
      await addHistoryEntry(id, {
        timestamp: now,
        user: updatedBy.trim(),
        action: 'Updated the official procedure',
        detail: 'Title, description, category, tags, or content modified'
      });
      await addActivity({
        timestamp: now,
        user: updatedBy.trim(),
        message: `${updatedBy.trim()} updated ${title.trim()}`,
        procedureId: id
      });
      navigate(`/procedure/${id}`);
    } catch (err) {
      setError('Unable to save: ' + err.message);
    }
    setSaving(false);
  };

  if (loading) return <div className="loading"><div className="spinner" /><br />Loading...</div>;
  if (!proc) return <div className="empty">Procedure not found.</div>;

  return (
    <>
      <h1 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Edit Procedure</h1>
      <div className="banner-warning">
        You're updating the official procedure. This change will be recorded in the update history.
      </div>
      <form onSubmit={handleSubmit} className="panel">
        <div className="form-group">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input value={category} onChange={(e) => setCategory(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Tags (comma-separated)</label>
          <input value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Procedure Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} style={{ minHeight: 220 }} />
        </div>
        <div className="form-group">
          <label>Your Name *</label>
          <input value={updatedBy} onChange={(e) => setUpdatedBy(e.target.value)} required placeholder="Enter your name" />
        </div>
        {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
          <Link to={`/procedure/${id}`} className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </>
  );
}
