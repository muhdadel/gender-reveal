import { useEffect, useState } from 'react';
import { getRemaining, pad } from '../hooks';

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
];

export function LiveCount() {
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

  if (remaining.done) {
    return <p className="lede">The moment is here.</p>;
  }

  return (
    <div className="count-grid" role="group" aria-label="Time remaining until Saturday 19 December 2026 at 7:00 PM">
      {UNITS.map(([key, label]) => (
        <div className="count-unit" key={key}>
          <strong className="count-num">
            <span key={remaining[key]}>{pad(remaining[key])}</span>
          </strong>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
