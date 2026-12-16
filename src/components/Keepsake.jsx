import sonar from '../photo';

export function Keepsake({ variant = 'gallery' }) {
  return (
    <div className={`keepsake ${variant}`}>
      <div className="keepsake-photo">
        <img
          src={sonar}
          width="1280"
          height="720"
          alt="Ultrasound photograph of our baby"
          draggable="false"
          decoding="async"
          fetchPriority={variant === 'compact' ? 'high' : 'auto'}
        />
      </div>
    </div>
  );
}
