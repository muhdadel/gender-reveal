import { useRef, useState } from 'react';
import { Keepsake } from '../components/Keepsake';
import { LiveCount } from '../components/LiveCount';
import { Motif, TinyStar } from '../components/Marks';
import { Note } from '../components/Note';
import { useGuess, usePrefersReducedMotion } from '../hooks';
import { IdeasLink } from '../studio/IdeasLink';
import './idea-three.css';

const PIECES = [
  { id: 'photo', label: 'The photograph' },
  { id: 'words', label: 'A few words' },
  { id: 'evening', label: 'The evening' },
  { id: 'where', label: 'The place' },
];

const GUESS = {
  girl: 'Team Girl it is — a lovely guess. Saturday still keeps the secret.',
  boy: 'Team Boy it is — a lovely guess. Saturday still keeps the secret.',
};

export function IdeaThree() {
  const reduce = usePrefersReducedMotion();
  const [unsealed, setUnsealed] = useState(false);
  const [drag, setDrag] = useState(0);
  const [placed, setPlaced] = useState([]);
  const [noteOpen, setNoteOpen] = useState(false);
  const dragRef = useRef(0);
  const origin = useRef(null);
  const { pick, burst, choose } = useGuess('little-secret-guess-pieces');
  const done = placed.length === PIECES.length;

  const place = (id) => {
    setPlaced((current) => (current.includes(id) ? current : [...current, id]));
  };

  const onSealDown = (event) => {
    if (event.button != null && event.button !== 0) return;
    origin.current = event.clientY;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onSealMove = (event) => {
    if (origin.current == null) return;
    const next = Math.max(0, Math.min(170, origin.current - event.clientY));
    dragRef.current = next;
    setDrag(next);
  };

  const onSealUp = () => {
    if (dragRef.current > 92) setUnsealed(true);
    origin.current = null;
    dragRef.current = 0;
    setDrag(0);
  };

  return (
    <div className={`idea-three ${reduce ? 'is-still' : ''}`}>
      <IdeasLink />
      {unsealed ? (
        <div className="i3-board">
          <p className="eyebrow">Build the invitation</p>
          <h1>{done ? 'The card is whole.' : 'Place each piece.'}</h1>
          <p className="i3-progress">
            {placed.length} of {PIECES.length} placed
          </p>

          <article className="i3-card" aria-label="Invitation">
            <Slot id="photo" title="A first glance" filled={placed.includes('photo')}>
              <Keepsake variant="gallery" />
            </Slot>
            <Slot id="words" title="From the heart" filled={placed.includes('words')}>
              <p className="i3-love">Already loved more than words can say.</p>
            </Slot>
            <Slot id="evening" title="When" filled={placed.includes('evening')}>
              <p className="i3-when">Saturday, 19 December 2026</p>
              <p className="i3-clock">7:00 PM</p>
            </Slot>
            <Slot id="where" title="Where" filled={placed.includes('where')}>
              <p className="i3-where">Our Home</p>
            </Slot>
          </article>

          {!done && (
            <div className="i3-dock">
              {PIECES.map((piece) => {
                const used = placed.includes(piece.id);
                return (
                  <button
                    key={piece.id}
                    type="button"
                    className={`i3-piece ${used ? 'is-used' : ''}`}
                    onClick={() => place(piece.id)}
                    disabled={used}
                  >
                    {used ? 'Placed' : piece.label}
                  </button>
                );
              })}
            </div>
          )}

          {done && (
            <div className="i3-after">
              <p className="i3-join">
                Join us as we celebrate a new chapter and discover whether our little miracle is a boy or a girl.
              </p>
              <h2>
                Team Pink <span className="or">or</span> Team Blue?
              </h2>
              <div className="i3-teams">
                <button
                  type="button"
                  className={`i2-guess i2-girl ${pick === 'girl' ? 'is-picked' : ''}`}
                  aria-pressed={pick === 'girl'}
                  onClick={() => choose('girl')}
                >
                  <span aria-hidden="true">💗</span>
                  <strong>Team Girl</strong>
                  {burst === 'girl' && <Burst />}
                </button>
                <button
                  type="button"
                  className={`i2-guess i2-boy ${pick === 'boy' ? 'is-picked' : ''}`}
                  aria-pressed={pick === 'boy'}
                  onClick={() => choose('boy')}
                >
                  <span aria-hidden="true">💙</span>
                  <strong>Team Boy</strong>
                  {burst === 'boy' && <Burst />}
                </button>
              </div>
              <p className="i3-note" aria-live="polite">
                {pick ? GUESS[pick] : 'A playful guess. Saturday still keeps the secret.'}
              </p>
              <LiveCount />
              <p className="i3-close">We can't wait to share this special moment with you!</p>
              <button type="button" className="btn" onClick={() => setNoteOpen(true)}>
                <TinyStar />
                <span>Can't Wait to See You!</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="i3-sealed">
          <Motif />
          <p className="eyebrow">A sealed note</p>
          <h1>
            Two little possibilities...
            <em> One big surprise!</em>
          </h1>
          <p className="i3-lead">
            Our greatest little adventure is about to reveal its sweetest secret.
          </p>
          <div className="i3-envelope">
            <Keepsake variant="compact" />
            <button
              type="button"
              className="i3-seal"
              style={{ transform: `translateY(${-drag}px)` }}
              onPointerDown={onSealDown}
              onPointerMove={onSealMove}
              onPointerUp={onSealUp}
              onPointerCancel={onSealUp}
              aria-label="Drag the seal upward to unseal the invitation"
            >
              <span>Seal</span>
            </button>
          </div>
          <p className="i3-hint">{reduce ? 'Open the seal' : 'Drag the seal upward'}</p>
          <button type="button" className="btn" onClick={() => setUnsealed(true)}>
            <span>Unseal</span>
          </button>
        </div>
      )}
      <Note open={noteOpen} onClose={() => setNoteOpen(false)} />
    </div>
  );
}

function Slot({ title, filled, children }) {
  return (
    <section className={`i3-slot ${filled ? 'is-filled' : ''}`}>
      <p className="i3-kicker">{title}</p>
      {filled ? children : <span>Waiting for its piece</span>}
    </section>
  );
}

function Burst() {
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <i key={index} style={{ '--i': index }} />
      ))}
    </span>
  );
}
