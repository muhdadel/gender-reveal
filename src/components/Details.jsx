import { useReveal } from '../hooks';
import { DiamondRule, Motif } from './Marks';

export function Details({ active }) {
  const ref = useReveal(active);

  return (
    <section className="chapter" aria-labelledby="details-title">
      <div ref={ref} className="section reveal">
        <article className="invite-card">
          <Motif />
          <p className="eyebrow">Please join us</p>
          <h2 id="details-title">
            A Little Surprise
            <em> Is On The Way!</em>
          </h2>
          <p className="lede card-copy">
            Join us as we celebrate a new chapter and discover whether our little miracle is a boy
            or a girl.
          </p>
          <DiamondRule />
          <div className="date-block">
            <p className="date-kicker">Saturday</p>
            <p className="date-num">19</p>
            <p className="date-month">
              December <span>2026</span>
            </p>
          </div>
          <div className="when">
            <div>
              <p className="when-label">Time</p>
              <p className="when-value">7:00 PM</p>
            </div>
            <span className="when-dot" aria-hidden="true" />
            <div>
              <p className="when-label">Location</p>
              <p className="when-value">Our Home</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
