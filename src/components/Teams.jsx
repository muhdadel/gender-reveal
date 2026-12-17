import { useEffect, useState } from 'react';
import { cleanName, guestId, saveGuess } from '../guesses';
import { useReveal } from '../hooks';
import { HeartIcon, StarIcon } from './Marks';

const STORAGE_KEY = 'little-secret-guess';
const NAME_KEY = 'little-secret-name';

const COPY = {
  girl: 'Team Girl it is — a lovely guess. Saturday still keeps the secret.',
  boy: 'Team Boy it is — a lovely guess. Saturday still keeps the secret.',
};

function readName() {
  try {
    return localStorage.getItem(NAME_KEY) || '';
  } catch {
    return '';
  }
}

function readGuess() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'girl' || saved === 'boy' ? saved : null;
  } catch {
    return null;
  }
}

export function Teams({ active }) {
  const ref = useReveal(active);
  const [pick, setPick] = useState(readGuess);
  const [name, setName] = useState(readName);
  const [burst, setBurst] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!burst) return undefined;
    const id = window.setTimeout(() => setBurst(null), 720);
    return () => window.clearTimeout(id);
  }, [burst]);

  const choose = async (side) => {
    const written = cleanName(name);
    if (!written) {
      setStatus('Write your name first, then pick a side.');
      document.getElementById('guest-name')?.focus();
      return;
    }

    setPick(side);
    setName(written);
    setBurst(side);
    setStatus('Writing your guess down…');
    try {
      localStorage.setItem(STORAGE_KEY, side);
      localStorage.setItem(NAME_KEY, written);
    } catch {
      /* The guess can still be sent if this phone cannot store it. */
    }

    try {
      await saveGuess({
        id: guestId(),
        name: written,
        guess: side,
        at: new Date().toISOString(),
      });
      setStatus(`${COPY[side]} We wrote it down.`);
    } catch {
      setStatus('We kept your guess on this phone, but it did not reach the list. Try that side again.');
    }
  };

  return (
    <section className="chapter band" aria-labelledby="teams-title">
      <div ref={ref} className="section center reveal">
        <p className="eyebrow">A playful guess</p>
        <h2 id="teams-title">
          Team Pink <span className="or">or</span> Team Blue?
        </h2>
        <p className="lede">
          Two possibilities. One sweet secret. Write your name, then choose a side.
        </p>
        <label className="guess-name" htmlFor="guest-name">
          Your name
          <input
            id="guest-name"
            name="guest-name"
            autoComplete="name"
            enterKeyHint="done"
            maxLength={40}
            placeholder="So we remember your guess"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (status) setStatus('');
            }}
          />
        </label>
        <div className="team-grid" role="group" aria-label="Playful team guess">
          <TeamCard
            side="girl"
            label="Team Girl"
            note="A blush-colored hunch"
            icon={<HeartIcon />}
            picked={pick === 'girl'}
            bursting={burst === 'girl'}
            onChoose={choose}
          />
          <TeamCard
            side="boy"
            label="Team Boy"
            note="A sky-colored hunch"
            icon={<StarIcon />}
            picked={pick === 'boy'}
            bursting={burst === 'boy'}
            onChoose={choose}
          />
        </div>
        <p className="guess-note" aria-live="polite">
          {status || (pick ? COPY[pick] : 'No one knows yet — not even us.')}
        </p>
        <a className="guess-board" href="#tally">
          See everyone's guesses
        </a>
      </div>
    </section>
  );
}

function TeamCard({ side, label, note, icon, picked, bursting, onChoose }) {
  return (
    <button
      type="button"
      className={`team-card team-${side} ${picked ? 'is-picked' : ''}`}
      aria-pressed={picked}
      onClick={() => onChoose(side)}
    >
      {picked && <span className="badge">Your guess</span>}
      {icon}
      <span className="team-label">
        <span aria-hidden="true">{side === 'girl' ? '💗' : '💙'}</span> {label}
      </span>
      <span className="team-note">{note}</span>
      {bursting && (
        <span className="burst" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <i key={index} style={{ '--i': index }} />
          ))}
        </span>
      )}
    </button>
  );
}
