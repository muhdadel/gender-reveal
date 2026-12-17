const BIN = 'https://api.npoint.io/2522fb65cdba2453fd8c';
const FRESH = 'https://www.npoint.io/documents/2522fb65cdba2453fd8c';
const GUEST_KEY = 'little-secret-guest';

export function guestId() {
  try {
    const saved = localStorage.getItem(GUEST_KEY);
    if (saved) return saved;
    const next = window.crypto?.randomUUID?.() || `guest-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    localStorage.setItem(GUEST_KEY, next);
    return next;
  } catch {
    return `guest-${Date.now()}`;
  }
}

export function cleanName(value) {
  return String(value || '')
    .replace(/[\u0000-\u001F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40);
}

function isGuess(item) {
  return (
    item &&
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    item.name.length > 0 &&
    item.name.length <= 40 &&
    (item.guess === 'girl' || item.guess === 'boy')
  );
}

export async function loadGuesses() {
  const response = await fetch(`${FRESH}?t=${Date.now()}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('The list could not be read.');
  const data = await response.json();
  const list = Array.isArray(data) ? data : data?.contents;
  return Array.isArray(list) ? list.filter(isGuess) : [];
}

export async function saveGuess(entry) {
  let base = await loadGuesses();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const next = base.filter((item) => item.id !== entry.id);
    next.push(entry);
    const response = await fetch(BIN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(next),
    });
    if (!response.ok) continue;

    const fresh = await loadGuesses();
    const ours = fresh.find((item) => item.id === entry.id);
    const dropped = base.some((item) => item.id !== entry.id && !fresh.some((row) => row.id === item.id));
    if (ours && ours.name === entry.name && ours.guess === entry.guess && !dropped) return fresh;
    base = fresh;
  }

  throw new Error('The guess could not be written down.');
}
