import { useState } from 'react';
import { Keepsake } from '../components/Keepsake';
import { LiveCount } from '../components/LiveCount';
import { TinyStar } from '../components/Marks';
import { Note } from '../components/Note';
import { useGuess, usePrefersReducedMotion } from '../hooks';
import { IdeasLink } from '../studio/IdeasLink';
import './idea-four.css';

const BALLOONS = [
  { id: 'photo', tone: 'gold', tease: 'A first look' },
  { id: 'love', tone: 'lilac', tease: 'A feeling' },
  { id: 'day', tone: 'blush', tease: 'A day' },
  { id: 'time', tone: 'sky', tease: 'A time' },
  { id: 'home', tone: 'cream', tease: 'A place' },
];

const TAUNTS = [
  'The sky is innocent.',
  'Pop a balloon, not the air.',
  'So close. Try again.',
  'They wobble when they are nervous.',
];

const GUESS = {
  girl: 'Team Girl it is — a lovely guess. Saturday still keeps the secret.',
  boy: 'Team Boy it is — a lovely guess. Saturday still keeps the secret.',
};

export function IdeaFour() {
  const reduce = usePrefersReducedMotion();
  const [popped, setPopped] = useState([]);
  const [popping, setPopping] = useState(null);
  const [jealous, setJealous] = useState(false);
  const [bursts, setBursts] = useState([]);
  const [taunt, setTaunt] = useState('Five balloons. The evening is hiding in them.');
  const [noteOpen, setNoteOpen] = useState(false);
  const { pick, choose } = useGuess('little-secret-guess-pop');
  const done = popped.length === BALLOONS.length;

  const pop = (id, event) => {
    if (popped.includes(id) || popping) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const burst = {
      id: `${id}-${Date.now()}`,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.35,
    };
    setBursts((current) => [...current, burst]);
    window.setTimeout(() => {
      setBursts((current) => current.filter((item) => item.id !== burst.id));
    }, 800);
    if (reduce) {
      setPopped((current) => [...current, id]);
      return;
    }
    setPopping(id);
    setJealous(true);
    window.setTimeout(() => setJealous(false), 480);
    window.setTimeout(() => {
      setPopped((current) => [...current, id]);
      setPopping(null);
    }, 420);
  };

  const teaseSky = (event) => {
    if (event.target.closest('button, a')) return;
    setTaunt(TAUNTS[Math.floor(Math.random() * TAUNTS.length)]);
  };

  return (
    <div className={`idea-four ${reduce ? 'is-still' : ''} ${jealous ? 'is-jealous' : ''}`} onClick={teaseSky}>
      <IdeasLink />
      <header className="i4-head">
        <p className="eyebrow">A mischievous invitation</p>
        <h1>{done ? 'You caught the evening.' : 'Pop the secret.'}</h1>
        <p className="i4-taunt" aria-live="polite">
          {done ? 'Every balloon kept the secret. Saturday will not.' : taunt}
        </p>
      </header>

      {!done && (
        <div className="i4-balloons">
          {BALLOONS.filter((balloon) => !popped.includes(balloon.id)).map((balloon) => (
            <button
              key={balloon.id}
              type="button"
              className={`i4-balloon tone-${balloon.tone} ${popping === balloon.id ? 'is-popping' : ''}`}
              style={{ '--d': `${BALLOONS.findIndex((item) => item.id === balloon.id) * 0.35}s` }}
              onClick={(event) => pop(balloon.id, event)}
            >
              <span className="i4-orb">
                <span className="i4-shine" />
                <span>{balloon.tease}</span>
              </span>
              <span className="i4-knot" />
              <span className="i4-string" />
            </button>
          ))}
        </div>
      )}

      <div className="i4-caught">
        {popped.includes('photo') && (
          <article className="i4-prize">
            <Keepsake variant="compact" />
          </article>
        )}
        {popped.includes('love') && (
          <article className="i4-prize">
            <p className="i4-love">Already loved more than words can say.</p>
          </article>
        )}
        {popped.includes('day') && (
          <article className="i4-prize">
            <p className="i4-kicker">Saturday</p>
            <p className="i4-big">19</p>
            <p className="i4-kicker">December 2026</p>
          </article>
        )}
        {popped.includes('time') && (
          <article className="i4-prize">
            <p className="i4-kicker">Time</p>
            <p className="i4-clock">7:00 PM</p>
          </article>
        )}
        {popped.includes('home') && (
          <article className="i4-prize">
            <p className="i4-kicker">Location</p>
            <p className="i4-place">Our Home</p>
          </article>
        )}
      </div>

      {done && (
        <section className="i4-finale">
          <p className="i4-join">
            Join us as we celebrate a new chapter and discover whether our little miracle is a boy or a girl.
          </p>
          <h2>Team Pink <span className="or">or</span> Team Blue?</h2>
          <p className="i4-soft">One last pop, just for fun. Saturday still will not tell.</p>
          <div className="i4-teams">
            <button
              type="button"
              className={`i4-team tone-blush ${pick === 'girl' ? 'is-picked' : ''}`}
              aria-pressed={pick === 'girl'}
              onClick={() => choose('girl')}
            >
              <span aria-hidden="true">💗</span> Team Girl
            </button>
            <button
              type="button"
              className={`i4-team tone-sky ${pick === 'boy' ? 'is-picked' : ''}`}
              aria-pressed={pick === 'boy'}
              onClick={() => choose('boy')}
            >
              <span aria-hidden="true">💙</span> Team Boy
            </button>
          </div>
          <p className="i4-soft" aria-live="polite">
            {pick ? GUESS[pick] : 'Pick a balloon. It is only a guess.'}
          </p>
          <LiveCount />
          <p className="i4-wait">We can't wait to share this special moment with you!</p>
          <button type="button" className="btn i4-cta" onClick={() => setNoteOpen(true)}>
            <TinyStar />
            <span>Can't Wait to See You!</span>
          </button>
        </section>
      )}

      {bursts.map((burst) => (
        <span key={burst.id} className="i4-confetti" style={{ left: burst.x, top: burst.y }} aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <i key={index} style={{ '--i': index }} />
          ))}
        </span>
      ))}
      <Note open={noteOpen} onClose={() => setNoteOpen(false)} />
    </div>
  );
}
