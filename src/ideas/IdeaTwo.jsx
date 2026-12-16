import { useEffect, useRef, useState } from 'react';
import { Keepsake } from '../components/Keepsake';
import { LiveCount } from '../components/LiveCount';
import { Motif, TinyStar } from '../components/Marks';
import { Note } from '../components/Note';
import { useGuess, usePrefersReducedMotion } from '../hooks';
import { IdeasLink } from '../studio/IdeasLink';
import './idea-two.css';

const COUNT = 5;
const RING = 2 * Math.PI * 42;

const GUESS = {
  girl: 'Team Girl it is — a lovely guess. Saturday still keeps the secret.',
  boy: 'Team Boy it is — a lovely guess. Saturday still keeps the secret.',
};

export function IdeaTwo() {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [flipped, setFlipped] = useState({ date: false, time: false, place: false });
  const viewRef = useRef(null);
  const holdFrame = useRef(0);
  const { pick, burst, choose } = useGuess('little-secret-guess-story');

  const go = (next) => setIndex(Math.max(0, Math.min(COUNT - 1, next)));

  useEffect(() => {
    const node = viewRef.current;
    if (!node) return undefined;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const down = (event) => {
      if (event.target.closest('button, a')) {
        tracking = false;
        return;
      }
      tracking = true;
      startX = event.clientX;
      startY = event.clientY;
      node.setPointerCapture?.(event.pointerId);
    };
    const up = (event) => {
      if (!tracking) return;
      tracking = false;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
      setIndex((current) => {
        if (dx < 0) return Math.min(COUNT - 1, current + 1);
        return Math.max(0, current - 1);
      });
    };

    const cancel = () => {
      tracking = false;
    };
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', cancel);
    return () => {
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', cancel);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') go(index + 1);
      if (event.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const stopHold = () => {
    cancelAnimationFrame(holdFrame.current);
    setHold(0);
  };

  const startHold = (event) => {
    if (event.button != null && event.button !== 0) return;
    if (reduce) {
      go(1);
      return;
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const began = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - began) / 880);
      setHold(progress);
      if (progress >= 1) {
        setHold(0);
        setIndex(1);
        if (navigator.vibrate) navigator.vibrate(12);
        return;
      }
      holdFrame.current = requestAnimationFrame(tick);
    };
    holdFrame.current = requestAnimationFrame(tick);
  };

  return (
    <div className={`idea-two ${reduce ? 'is-still' : ''}`}>
      <IdeasLink />
      <div className="i2-progress">
        {Array.from({ length: COUNT }, (_, step) => (
          <button
            key={step}
            type="button"
            tabIndex={-1}
            aria-label={`Page ${step + 1}`}
            className={step === index ? 'is-on' : step < index ? 'is-done' : ''}
            onClick={() => go(step)}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Page {index + 1} of {COUNT}
      </p>
      <div className="i2-viewport" ref={viewRef}>
        <div className="i2-track" style={{ '--i': index }}>
          <section className="i2-slide i2-cover" aria-label="Opening">
            <Motif />
            <p className="eyebrow">You're invited</p>
            <Keepsake variant="compact" />
            <p className="display">
              <span>Two little possibilities...</span>
              <em>One big surprise!</em>
            </p>
            <p className="i2-sub">
              Our greatest little adventure is about to reveal its sweetest secret.
            </p>
            <button
              type="button"
              className="i2-hold"
              onPointerDown={startHold}
              onPointerUp={stopHold}
              onPointerCancel={stopHold}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="42" className="i2-ring-track" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="i2-ring-fill"
                  style={{ strokeDasharray: RING, strokeDashoffset: RING * (1 - hold) }}
                />
              </svg>
              <span>{reduce ? 'Open the story' : 'Hold to open'}</span>
            </button>
            {!reduce && (
              <button type="button" className="i2-text" onClick={() => go(1)}>
                or tap to begin
              </button>
            )}
          </section>

          <section className="i2-slide" aria-label="Ultrasound">
            <p className="eyebrow">A first glance</p>
            <Keepsake variant="gallery" />
            <h2>Already loved more than words can say.</h2>
          </section>

          <section className="i2-slide" aria-label="Team guess">
            <p className="eyebrow">A playful guess</p>
            <h2>
              Team Pink <span className="or">or</span> Team Blue?
            </h2>
            <p className="i2-sub">No one knows yet. Choose a side, just for the joy of guessing.</p>
            <div className="i2-teams">
              <GuessCard side="girl" label="Team Girl" picked={pick === 'girl'} bursting={burst === 'girl'} onChoose={choose} />
              <GuessCard side="boy" label="Team Boy" picked={pick === 'boy'} bursting={burst === 'boy'} onChoose={choose} />
            </div>
            <p className="i2-note" aria-live="polite">
              {pick ? GUESS[pick] : 'Saturday still keeps the secret.'}
            </p>
          </section>

          <section className="i2-slide" aria-label="Event details">
            <p className="eyebrow">Please join us</p>
            <h2>A Little Surprise Is On The Way!</h2>
            <p className="i2-sub">
              Join us as we celebrate a new chapter and discover whether our little miracle is a boy or a girl.
            </p>
            <div className="i2-flips">
              <FlipCard
                open={flipped.date}
                front="Tap for the day"
                back="Saturday, 19 December 2026"
                onToggle={() => setFlipped((current) => ({ ...current, date: !current.date }))}
              />
              <FlipCard
                open={flipped.time}
                front="Tap for the time"
                back="7:00 PM"
                onToggle={() => setFlipped((current) => ({ ...current, time: !current.time }))}
              />
              <FlipCard
                open={flipped.place}
                front="Tap for the place"
                back="Our Home"
                onToggle={() => setFlipped((current) => ({ ...current, place: !current.place }))}
              />
            </div>
          </section>

          <section className="i2-slide" aria-label="Countdown">
            <Motif />
            <p className="eyebrow">With all our love</p>
            <h2>We can't wait to share this special moment with you!</h2>
            <LiveCount />
            <button type="button" className="btn i2-cta" onClick={() => setNoteOpen(true)}>
              <TinyStar />
              <span>Can't Wait to See You!</span>
            </button>
          </section>
        </div>
      </div>

      <div className="i2-nav">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0}>
          Back
        </button>
        <button type="button" className="is-next" onClick={() => go(index + 1)} disabled={index === COUNT - 1}>
          Next
        </button>
      </div>
      <Note open={noteOpen} onClose={() => setNoteOpen(false)} />
    </div>
  );
}

function GuessCard({ side, label, picked, bursting, onChoose }) {
  return (
    <button
      type="button"
      className={`i2-guess i2-${side} ${picked ? 'is-picked' : ''}`}
      aria-pressed={picked}
      onClick={() => onChoose(side)}
    >
      <span aria-hidden="true">{side === 'girl' ? '💗' : '💙'}</span>
      <strong>{label}</strong>
      {picked && <em>Your guess</em>}
      {bursting && (
        <span className="burst" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} style={{ '--i': i }} />
          ))}
        </span>
      )}
    </button>
  );
}

function FlipCard({ open, front, back, onToggle }) {
  return (
    <button type="button" className={`i2-flip ${open ? 'is-flipped' : ''}`} aria-pressed={open} onClick={onToggle}>
      <span className="i2-flip-inner">
        <span className="i2-face i2-front" aria-hidden={open}>{front}</span>
        <span className="i2-face i2-back" aria-hidden={!open}>{back}</span>
      </span>
    </button>
  );
}
