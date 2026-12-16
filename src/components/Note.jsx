import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Motif } from './Marks';

export function Note({ open, onClose }) {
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

  if (!open) return null;

  return createPortal(
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="see-you-title">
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
  );
}
