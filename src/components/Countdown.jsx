import { useEffect, useState } from 'react';
import { getRemaining, pad, useReveal } from '../hooks';

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
];

export function Countdown({ active }) {
  const ref = useReveal(active);
  const [remaining, setRemaining] = useState(() => getRemaining());

  useEffect(() => {
    let intervalId = 0;
    const timeoutId = window.setTimeout(() => {
      setRemaining(getRemaining());
      intervalId = window.setInterval(() => setRemaining(getRemaining()), 1000);
    }, 1000 - (Date.now() % 1000));

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="chapter chapter-count" aria-labelledby="count-title">
      <div ref={ref} className="section center reveal">
        <p className="eyebrow">Until we gather</p>
        <h2 id="count-title">{remaining.done ? 'The moment is here' : 'The surprise is almost here'}</h2>
        {remaining.done ? (
          <p className="lede">Saturday has arrived. Come on in — our home is ready for you.</p>
        ) : (
          <div
            className="count-grid"
            role="group"
            aria-label="Time remaining until Saturday 19 December 2026 at 7:00 PM"
          >
            {UNITS.map(([key, label]) => (
              <div className="count-unit" key={key}>
                <strong className="count-num">
                  <span key={remaining[key]}>{pad(remaining[key])}</span>
                </strong>
                <span className="count-label">{label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
