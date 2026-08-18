# ALAW Procedures

Internal company knowledge center for ALAW process procedures.

Built with React + Vite + Firebase Realtime Database.

## Features

- Official procedures extracted from the ALAW Process Manual 2026
- Important Notes intelligently matched to procedures
- Full-text search across titles, content, steps, tags, and notes
- Employee-added Important Notes (clearly distinguished from official)
- Reddit-style threaded questions & discussion
- Procedure editing with full update history
- Activity feed
- Mobile-responsive professional UI
- No login required (name-based attribution only)
- Data isolated under `/alawProcedures` in your existing Firebase project

## Setup

1. Clone / open this project
2. Copy `.env.example` to `.env` and fill in your existing Firebase config:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

3. Install & run:

```bash
npm install
npm run dev
```

4. On first load the app will seed procedures + matched Important Notes into `/alawProcedures` (only once).

## Production / Vercel

```bash
npm run build
```

Deploy the `dist` folder (or connect the GitHub repo to Vercel).  
`vercel.json` already contains the SPA rewrite so client routes work on refresh.

## Firebase Data Structure

All data lives under:

```
/alawProcedures
  /procedures/{id}
  /importantNotes/{procedureId}/{noteId}
  /comments/{procedureId}/{commentId}
  /updateHistory/{procedureId}/{entryId}
  /activity/{id}
  /meta
```

This application never reads or writes outside `/alawProcedures`.

## Security Note

There is no authentication. Anyone with the URL can add notes and comments under any name. Use Firebase Security Rules to restrict write access if needed for your environment.

## Source Material

- Official procedures: ASI – ALAW Process Manual 2026
- Important Notes: Internal Important Notes list (matched by keyword/context to procedures)

