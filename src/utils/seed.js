import { seedProcedures, seedImportantNotes } from '../data/seedProcedures';
import { isFirebaseConfigured } from '../firebase/config';
import { 
  isSeeded, 
  markSeeded, 
  saveProcedure, 
  addImportantNote,
  writeData,
  paths
} from '../firebase/db';

export async function runInitialSeed(force = false) {
  if (!isFirebaseConfigured) {
    return { success: false, message: 'Firebase not configured', count: 0 };
  }

  if (!force) {
    const already = await isSeeded();
    if (already) {
      console.log('Database already seeded. Skipping.');
      return { success: true, message: 'Already seeded', count: 0 };
    }
  }

  const now = Date.now();
  let count = 0;

  for (const proc of seedProcedures) {
    const { id, ...rest } = proc;
    const procedureData = {
      ...rest,
      createdAt: now,
      createdBy: 'System Import',
      lastUpdatedAt: now,
      lastUpdatedBy: 'System Import',
      employeeCreated: false,
      noteCount: 0,
      commentCount: 0
    };

    await saveProcedure(id, procedureData);
    count++;

    const notes = seedImportantNotes[id] || [];
    for (const note of notes) {
      await addImportantNote(id, {
        text: note.text,
        type: note.type || 'Process Rule',
        source: 'Important Notes / Process Manual',
        official: note.official !== false,
        createdAt: now,
        createdBy: 'System Import'
      });
    }

    if (notes.length > 0) {
      await writeData(`${paths.procedures}/${id}/noteCount`, notes.length);
    }
  }

  await markSeeded();

  return { success: true, message: `Seeded ${count} procedures`, count };
}
