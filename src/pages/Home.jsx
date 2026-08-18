import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToProcedures, subscribeToActivity } from '../firebase/db';
import { formatDate, timeAgo } from '../utils/helpers';

export default function Home() {
  const [procedures, setProcedures] = useState([]);
  const [activity, setActivity] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub1 = subscribeToProcedures((list) => {
      setProcedures(list || []);
      setLoading(false);
    });
    const unsub2 = subscribeToActivity((list) => setActivity(list || []), 15);
    return () => { unsub1(); unsub2(); };
  }, []);

  const recent = [...procedures].sort((a, b) => (b.lastUpdatedAt || 0) - (a.lastUpdatedAt || 0)).slice(0, 6);
  const withNotes = procedures.filter((p) => (p.noteCount || 0) > 0).slice(0, 6);

  const filtered = query.trim()
    ? procedures.filter((p) => {
        const q = query.toLowerCase();
        return (
          (p.title || '').toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(q)) ||
          (p.category || '').toLowerCase().includes(q)
        );
      })
    : [];

  return (
    <>
      <div className="search-hero">
        <h1>ALAW Procedures</h1>
        <p>Company Procedures &amp; Knowledge Center</p>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="search"
            placeholder="Search procedures, tasks, notes, or keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {query.trim() && (
        <section>
          <h2 className="section-title">Search Results ({filtered.length})</h2>
          {filtered.length === 0 ? (
            <div className="empty">No procedures match your search.</div>
          ) : (
            <div className="card-grid">
              {filtered.map((p) => (
                <Link key={p.id} to={`/procedure/${p.id}`} className="proc-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <span className="category-badge">{p.category || 'General'}</span>
                  <h3>{p.title}</h3>
                  <p className="desc">{p.description}</p>
                  <div className="meta">
                    <span>⚠ {p.noteCount || 0} Notes</span>
                    <span>💬 {p.commentCount || 0} Discussions</span>
                    <span>Updated {formatDate(p.lastUpdatedAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {!query.trim() && (
        <>
          {loading ? (
            <div className="loading"><div className="spinner" /><br />Loading procedures...</div>
          ) : (
            <>
              <section>
                <h2 className="section-title">Recently Updated</h2>
                <div className="card-grid">
                  {recent.map((p) => (
                    <Link key={p.id} to={`/procedure/${p.id}`} className="proc-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                      <span className="category-badge">{p.category || 'General'}</span>
                      <h3>{p.title}</h3>
                      <p className="desc">{p.description}</p>
                      <div className="meta">
                        <span>⚠ {p.noteCount || 0} Notes</span>
                        <span>Updated {formatDate(p.lastUpdatedAt)}</span>
                        <span>by {p.lastUpdatedBy || 'System'}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="section-title">Procedures with Important Notes</h2>
                <div className="card-grid">
                  {withNotes.map((p) => (
                    <Link key={p.id} to={`/procedure/${p.id}`} className="proc-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                      <span className="category-badge">{p.category || 'General'}</span>
                      <h3>{p.title}</h3>
                      <p className="desc">{p.description}</p>
                      <div className="meta">
                        <span>⚠ {p.noteCount || 0} Important Notes</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="panel">
                <h2>Recent Activity</h2>
                {activity.length === 0 ? (
                  <p className="empty">No recent activity yet.</p>
                ) : (
                  activity.map((a) => (
                    <div key={a.id} className="activity-item">
                      <span className="activity-time">{timeAgo(a.timestamp)}</span>
                      <span>{a.message || `${a.user || 'Someone'} performed an action`}</span>
                    </div>
                  ))
                )}
              </section>
            </>
          )}
        </>
      )}
    </>
  );
}
