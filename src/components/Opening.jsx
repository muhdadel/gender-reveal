import { DiamondRule, Motif, TinyStar } from './Marks';
import { Keepsake } from './Keepsake';

export function Opening({ phase, onOpen }) {
  const sealed = phase === 'sealed';

  return (
    <section className={`opening phase-${phase}`} aria-hidden={phase === 'open'}>
      <div className="opening-bg" />
      <div className="halo" />
      <span className="cloud cloud-a" />
      <span className="cloud cloud-b" />
      <span className="cloud cloud-c desk-only" />
      <span className="spark spark-a" />
      <span className="spark spark-b" />
      <span className="spark spark-c" />
      <span className="spark spark-d desk-only" />
      <span className="spark spark-e desk-only" />
      <span className="floater floater-a" />
      <span className="floater floater-b desk-only" />
      <div className="bloom" />
      <div className="opening-center">
        <Motif />
        <p className="eyebrow">You're invited</p>
        <Keepsake variant="compact" />
        <p className="display">
          <span>Two little possibilities...</span>
          <em>One big surprise!</em>
        </p>
        <p className="subtitle">
          Our greatest little adventure is about to reveal its sweetest secret.
        </p>
        <div className="btn-wrap">
          <button type="button" className="btn" onClick={onOpen} disabled={!sealed}>
            <TinyStar />
            <span>Open Your Invitation</span>
          </button>
        </div>
        <DiamondRule />
      </div>
    </section>
  );
}
