import { 
  ref, 
  get, 
  set, 
  push, 
  update, 
  onValue, 
  off
} from 'firebase/database';
import { db, isFirebaseConfigured } from './config';

const ROOT = 'alawProcedures';

export const paths = {
  procedures: `${ROOT}/procedures`,
  importantNotes: `${ROOT}/importantNotes`,
  comments: `${ROOT}/comments`,
  updateHistory: `${ROOT}/updateHistory`,
  activity: `${ROOT}/activity`,
  categories: `${ROOT}/categories`,
  meta: `${ROOT}/meta`
};

function ensureDb() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured. Add VITE_FIREBASE_* env vars in Vercel.');
  }
  return db;
}

export function getRef(path) {
  return ref(ensureDb(), path);
}

export async function readData(path) {
  const snapshot = await get(ref(ensureDb(), path));
  return snapshot.exists() ? snapshot.val() : null;
}

export async function writeData(path, data) {
  await set(ref(ensureDb(), path), data);
}

export async function updateData(path, data) {
  await update(ref(ensureDb(), path), data);
}

export async function pushData(path, data) {
  const newRef = push(ref(ensureDb(), path));
  await set(newRef, data);
  return newRef.key;
}

export async function getAllProcedures() {
  const data = await readData(paths.procedures);
  if (!data) return [];
  return Object.entries(data).map(([id, proc]) => ({ id, ...proc }));
}

export async function getProcedure(id) {
  const data = await readData(`${paths.procedures}/${id}`);
  return data ? { id, ...data } : null;
}

export async function saveProcedure(id, data) {
  await writeData(`${paths.procedures}/${id}`, data);
}

export async function updateProcedure(id, updates) {
  await updateData(`${paths.procedures}/${id}`, updates);
}

export async function getNotesForProcedure(procedureId) {
  const data = await readData(`${paths.importantNotes}/${procedureId}`);
  if (!data) return [];
  return Object.entries(data).map(([id, note]) => ({ id, ...note }));
}

export async function addImportantNote(procedureId, note) {
  return await pushData(`${paths.importantNotes}/${procedureId}`, note);
}

export async function getCommentsForProcedure(procedureId) {
  const data = await readData(`${paths.comments}/${procedureId}`);
  if (!data) return [];
  return Object.entries(data).map(([id, comment]) => ({ id, ...comment }));
}

export async function addComment(procedureId, comment) {
  return await pushData(`${paths.comments}/${procedureId}`, comment);
}

export async function getHistoryForProcedure(procedureId) {
  const data = await readData(`${paths.updateHistory}/${procedureId}`);
  if (!data) return [];
  return Object.entries(data)
    .map(([id, entry]) => ({ id, ...entry }))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
}

export async function addHistoryEntry(procedureId, entry) {
  return await pushData(`${paths.updateHistory}/${procedureId}`, entry);
}

export async function getRecentActivity(limit = 20) {
  const data = await readData(paths.activity);
  if (!data) return [];
  return Object.entries(data)
    .map(([id, item]) => ({ id, ...item }))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    .slice(0, limit);
}

export async function addActivity(activity) {
  return await pushData(paths.activity, activity);
}

export function subscribeToProcedures(callback) {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const r = ref(db, paths.procedures);
  onValue(r, (snapshot) => {
    const data = snapshot.val();
    if (!data) { callback([]); return; }
    callback(Object.entries(data).map(([id, proc]) => ({ id, ...proc })));
  }, (err) => {
    console.error(err);
    callback([]);
  });
  return () => off(r);
}

export function subscribeToProcedure(id, callback) {
  if (!isFirebaseConfigured || !db) {
    callback(null);
    return () => {};
  }
  const r = ref(db, `${paths.procedures}/${id}`);
  onValue(r, (snapshot) => {
    const data = snapshot.val();
    callback(data ? { id, ...data } : null);
  }, () => callback(null));
  return () => off(r);
}

export function subscribeToNotes(procedureId, callback) {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const r = ref(db, `${paths.importantNotes}/${procedureId}`);
  onValue(r, (snapshot) => {
    const data = snapshot.val();
    if (!data) { callback([]); return; }
    callback(Object.entries(data).map(([id, note]) => ({ id, ...note })));
  }, () => callback([]));
  return () => off(r);
}

export function subscribeToComments(procedureId, callback) {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const r = ref(db, `${paths.comments}/${procedureId}`);
  onValue(r, (snapshot) => {
    const data = snapshot.val();
    if (!data) { callback([]); return; }
    callback(Object.entries(data).map(([id, c]) => ({ id, ...c })));
  }, () => callback([]));
  return () => off(r);
}

export function subscribeToActivity(callback, limit = 30) {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const r = ref(db, paths.activity);
  onValue(r, (snapshot) => {
    const data = snapshot.val();
    if (!data) { callback([]); return; }
    const list = Object.entries(data)
      .map(([id, item]) => ({ id, ...item }))
      .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
      .slice(0, limit);
    callback(list);
  }, () => callback([]));
  return () => off(r);
}

export async function isSeeded() {
  if (!isFirebaseConfigured || !db) return false;
  const meta = await readData(paths.meta);
  return meta?.seeded === true;
}

export async function markSeeded() {
  await writeData(paths.meta, { seeded: true, seededAt: Date.now() });
}
