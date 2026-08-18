import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { saveProcedure, addHistoryEntry, addActivity } from '../firebase/db';
import { slugify } from '../utils/helpers';

export default function NewProcedure() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [createdBy, setCreatedBy] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !createdBy.trim()) return;
    setSaving(true);
    setError('');
    try {
      const id = slugify(title) + '-' + Date.now().toString(36).slice(-4);
      const now = Date.now();
      await saveProcedure(id, {
        title: title.trim(),
        description: description.trim(),
        category: category.trim() || 'General',
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        content: content.trim(),
        steps: [],
        source: 'Employee Created',
        sourcePages: [],
        createdAt: now,
        createdBy: createdBy.trim(),
        lastUpdatedAt: now,
        lastUpdatedBy: createdBy.trim(),
        employeeCreated: true,
        noteCount: 0,
        commentCount: 0
      });
      await addHistoryEntry(id, {
        timestamp: now,
        user: createdBy.trim(),
        action: 'Created this procedure',
        detail: 'Employee-created procedure'
      });
      await addActivity({
        timestamp: now,
        user: createdBy.trim(),
        message: `${createdBy.trim()} created new procedure: ${title.trim()}`,
        procedureId: id
      });
      navigate(`/procedure/${id}`);
    } catch (err) {
      setError('Unable to save: ' + err.message);
    }
    setSaving(false);
  };

  return (
    <>
      <h1 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>New Procedure</h1>
      <div className="banner-warning">
        Employee-created procedures are clearly marked until incorporated into the official Process Manual.
      </div>
      <form onSubmit={handleSubmit} className="panel">
        <div className="form-group">
          <label>Procedure Title *</label>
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
          <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="billing, recoverable, ..." />
        </div>
        <div className="form-group">
          <label>Procedure Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} style={{ minHeight: 180 }} placeholder="Official steps and instructions..." />
        </div>
        <div className="form-group">
          <label>Created By *</label>
          <input value={createdBy} onChange={(e) => setCreatedBy(e.target.value)} required placeholder="Your name" />
        </div>
        {error && <p style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</p>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Create Procedure'}</button>
          <Link to="/" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </>
  );
}
