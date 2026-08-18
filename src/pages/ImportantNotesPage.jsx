import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToProcedures, getNotesForProcedure } from '../firebase/db';
import { getNoteTypeClass, getNoteTypeIcon } from '../utils/helpers';

export default function ImportantNotesPage() {
  const [procedures, setProcedures] = useState([]);
  const [notesMap, setNotesMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToProcedures(async (list) => {
      setProcedures(list || []);
      const map = {};
      for (const p of list || []) {
        try {
          map[p.id] = await getNotesForProcedure(p.id);
        } catch {
          map[p.id] = [];
        }
      }
      setNotesMap(map);
      setLoading(false);
    });
    return unsub;
  }, []);

  const withNotes = procedures.filter((p) => (notesMap[p.id] || []).length > 0);

  return (
    <>
      <h1 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Important Notes</h1>
      <p style={{ marginBottom: '1.5rem', color: 'var(--text2)' }}>
        All Important Notes grouped by procedure. Click a note to open the related procedure.
      </p>
      {loading ? (
        <div className="loading"><div className="spinner" /><br />Loading notes...</div>
      ) : withNotes.length === 0 ? (
        <div className="empty">No important notes found. Seed the database or add notes from procedure pages.</div>
      ) : (
        withNotes.map((p) => (
          <div key={p.id} className="panel">
            <h2>
              <Link to={`/procedure/${p.id}`}>{p.title}</Link>
            </h2>
            {(notesMap[p.id] || []).map((n) => (
              <Link
                key={n.id}
                to={`/procedure/${p.id}`}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div className={'note-item ' + getNoteTypeClass(n.type)}>
                  <div className="note-header">
                    <span>{getNoteTypeIcon(n.type)} {n.type || 'Note'}</span>
                    {n.official ? <span className="official-badge">Official</span> : <span className="employee-badge">Employee</span>}
                  </div>
                  <div className="note-text">{n.text}</div>
                </div>
              </Link>
            ))}
          </div>
        ))
      )}
    </>
  );
}
