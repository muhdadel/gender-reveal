import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { HeartIcon, StarIcon } from './Marks';

const STORAGE_KEY = 'little-secret-guess';

const COPY = {
  girl: 'Team Girl it is — a lovely guess. Saturday still keeps the secret.',
  boy: 'Team Boy it is — a lovely guess. Saturday still keeps the secret.',
};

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
  const [burst, setBurst] = useState(null);

  useEffect(() => {
    if (!burst) return undefined;
    const id = window.setTimeout(() => setBurst(null), 720);
    return () => window.clearTimeout(id);
  }, [burst]);

  const choose = (side) => {
    setPick(side);
    setBurst(side);
    try {
      localStorage.setItem(STORAGE_KEY, side);
    } catch {
      /* Guessing still works if storage is unavailable. */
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
          Two possibilities. One sweet secret. Choose a side, just for the joy of guessing.
        </p>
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
          {pick ? COPY[pick] : 'No one knows yet — not even us.'}
        </p>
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
