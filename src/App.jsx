import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Procedures from './pages/Procedures';
import ProcedureDetail from './pages/ProcedureDetail';
import ImportantNotesPage from './pages/ImportantNotesPage';
import NewProcedure from './pages/NewProcedure';
import EditProcedure from './pages/EditProcedure';
import { runInitialSeed } from './utils/seed';
import { isFirebaseConfigured } from './firebase/config';
import './index.css';

function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setMobileOpen(false); }, [location]);
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="logo">
            <span className="logo-icon">AP</span>
            ALAW Procedures
          </NavLink>
          <nav className="nav">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/procedures">All Procedures</NavLink>
            <NavLink to="/notes">Important Notes</NavLink>
            <NavLink to="/new">+ New</NavLink>
          </nav>
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">☰</button>
        </div>
        <div className={"mobile-nav " + (mobileOpen ? "open" : "")}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/procedures">All Procedures</NavLink>
          <NavLink to="/notes">Important Notes</NavLink>
          <NavLink to="/new">+ New Procedure</NavLink>
        </div>
      </header>
      <main className="main">{children}</main>
    </div>
  );
}

function ConfigError() {
  return (
    <div style={{
      maxWidth: 640,
      margin: '4rem auto',
      padding: '2rem',
      background: '#fff',
      borderRadius: 12,
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,.1)',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ color: '#0b3d5c', marginBottom: '1rem', fontSize: '1.5rem' }}>
        Firebase not configured
      </h1>
      <p style={{ marginBottom: '1rem', color: '#4a5568', lineHeight: 1.6 }}>
        The app loaded, but Firebase environment variables are missing.
        That is why you previously saw a blank page.
      </p>
      <p style={{ marginBottom: '0.75rem', fontWeight: 600 }}>In Vercel:</p>
      <ol style={{ marginLeft: '1.25rem', marginBottom: '1.25rem', color: '#4a5568', lineHeight: 1.7 }}>
        <li>Open your project → <strong>Settings → Environment Variables</strong></li>
        <li>Add these (Production + Preview):</li>
      </ol>
      <pre style={{
        background: '#f7fafc',
        padding: '1rem',
        borderRadius: 8,
        fontSize: '0.85rem',
        overflow: 'auto',
        marginBottom: '1.25rem',
        border: '1px solid #e2e8f0'
      }}>{`VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_DATABASE_URL
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID`}</pre>
      <p style={{ marginBottom: '1rem', color: '#4a5568', lineHeight: 1.6 }}>
        Then go to <strong>Deployments → … → Redeploy</strong> (or push a new commit).
      </p>
      <p style={{ fontSize: '0.875rem', color: '#718096' }}>
        Values come from your Firebase console → Project settings → Your apps.
      </p>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    runInitialSeed(false).catch((err) => console.warn('Seed:', err.message));
  }, []);

  if (!isFirebaseConfigured) {
    return <ConfigError />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/procedures" element={<Procedures />} />
          <Route path="/procedure/:id" element={<ProcedureDetail />} />
          <Route path="/procedure/:id/edit" element={<EditProcedure />} />
          <Route path="/notes" element={<ImportantNotesPage />} />
          <Route path="/new" element={<NewProcedure />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
