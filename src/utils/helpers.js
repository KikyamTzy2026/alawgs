export function formatDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

export function timeAgo(ts) {
  if (!ts) return '';
  const seconds = Math.floor((Date.now() - ts) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(ts);
}

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

export function highlightMatch(text, query) {
  if (!query || !text) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

export function searchProcedures(procedures, notesMap, query) {
  if (!query || !query.trim()) return procedures;
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/).filter(Boolean);

  return procedures.filter((proc) => {
    const searchable = [
      proc.title || '',
      proc.description || '',
      proc.content || '',
      (proc.tags || []).join(' '),
      proc.category || '',
      ...(proc.steps || [])
    ].join(' ').toLowerCase();

    // Also search important notes
    const notes = notesMap[proc.id] || [];
    const notesText = notes.map((n) => n.text || '').join(' ').toLowerCase();

    const fullText = searchable + ' ' + notesText;

    return terms.every((term) => fullText.includes(term));
  });
}

export function getNoteTypeClass(type) {
  const map = {
    Critical: 'note-critical',
    Warning: 'note-warning',
    Reminder: 'note-reminder',
    'Client-Specific': 'note-client',
    'Process Rule': 'note-rule',
    Information: 'note-info'
  };
  return map[type] || 'note-info';
}

export function getNoteTypeIcon(type) {
  const map = {
    Critical: '🔴',
    Warning: '⚠️',
    Reminder: '🔔',
    'Client-Specific': '👤',
    'Process Rule': '📋',
    Information: 'ℹ️'
  };
  return map[type] || 'ℹ️';
}
