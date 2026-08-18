import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToProcedures } from '../firebase/db';
import { formatDate } from '../utils/helpers';

export default function Procedures() {
  const [procedures, setProcedures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('alpha');

  useEffect(() => {
    const unsub = subscribeToProcedures((list) => {
      setProcedures(list || []);
      setLoading(false);
    });
    return unsub;
  }, []);

  const categories = [...new Set(procedures.map((p) => p.category || 'General'))].sort();

  let list = [...procedures];
  if (filter !== 'all') list = list.filter((p) => (p.category || 'General') === filter);
  if (sort === 'alpha') list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  else if (sort === 'recent') list.sort((a, b) => (b.lastUpdatedAt || 0) - (a.lastUpdatedAt || 0));
  else if (sort === 'notes') list.sort((a, b) => (b.noteCount || 0) - (a.noteCount || 0));

  return (
    <>
      <h1 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>All Procedures</h1>
      <div className="filters">
        <button className={'filter-btn' + (filter === 'all' ? ' active' : '')} onClick={() => setFilter('all')}>All</button>
        {categories.map((c) => (
          <button key={c} className={'filter-btn' + (filter === c ? ' active' : '')} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="filters">
        <button className={'filter-btn' + (sort === 'alpha' ? ' active' : '')} onClick={() => setSort('alpha')}>A–Z</button>
        <button className={'filter-btn' + (sort === 'recent' ? ' active' : '')} onClick={() => setSort('recent')}>Recently Updated</button>
        <button className={'filter-btn' + (sort === 'notes' ? ' active' : '')} onClick={() => setSort('notes')}>Most Notes</button>
      </div>
      {loading ? (
        <div className="loading"><div className="spinner" /><br />Loading...</div>
      ) : list.length === 0 ? (
        <div className="empty">No procedures found. Configure Firebase and run seed.</div>
      ) : (
        <div className="card-grid">
          {list.map((p) => (
            <Link key={p.id} to={`/procedure/${p.id}`} className="proc-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <span className="category-badge">{p.category || 'General'}</span>
              <h3>{p.title}</h3>
              <p className="desc">{p.description}</p>
              <div className="meta">
                <span>⚠ {p.noteCount || 0}</span>
                <span>💬 {p.commentCount || 0}</span>
                <span>{formatDate(p.lastUpdatedAt)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
