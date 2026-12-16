export function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <div className="orb-wrap orb-a" data-speed="-0.08">
        <div className="orb" />
      </div>
      <div className="orb-wrap orb-b" data-speed="0.05">
        <div className="orb" />
      </div>
      <div className="orb-wrap orb-c" data-speed="-0.035">
        <div className="orb" />
      </div>
      <div className="orb-wrap orb-d" data-speed="0.025">
        <div className="orb" />
      </div>
    </div>
  );
}
