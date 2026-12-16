import { Keepsake } from './Keepsake';

export function Ultrasound() {
  return (
    <section className="chapter chapter-photo" aria-labelledby="love-line">
      <div className="section center">
        <p className="eyebrow">A first glance</p>
        <Keepsake variant="gallery" />
        <h1 id="love-line" className="love-line">
          Already loved more than words can say.
        </h1>
      </div>
    </section>
  );
}
