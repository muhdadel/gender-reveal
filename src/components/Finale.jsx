import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useReveal } from '../hooks';
import { Motif, TinyStar } from './Marks';

export function Finale({ active, open, onOpen, onClose }) {
  const ref = useReveal(active);
  const titleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    titleRef.current?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <section className="chapter finale" aria-labelledby="finale-title">
      <div ref={ref} className="section center reveal">
        <Motif />
        <p className="eyebrow">With all our love</p>
        <h2 id="finale-title">We can't wait to share this special moment with you!</h2>
        <div className="btn-wrap finale-btn">
          <button type="button" className="btn" onClick={onOpen}>
            <TinyStar />
            <span>Can't Wait to See You!</span>
          </button>
        </div>
        <p className="fine-print">Saturday, 19 December 2026 · 7:00 PM · Our Home</p>
      </div>

      {open &&
        createPortal(
          <div
            className="modal"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <div
              className="modal-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="see-you-title"
            >
              <Motif />
              <h3 id="see-you-title" ref={titleRef} tabIndex={-1}>
                We'll be waiting with open arms.
              </h3>
              <p className="modal-date">Saturday, 19 December 2026</p>
              <p className="modal-time">7:00 PM</p>
              <p className="modal-place">Our Home</p>
              <button type="button" className="btn btn-light" onClick={onClose}>
                <span>With love</span>
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
