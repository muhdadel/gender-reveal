import { useEffect, useRef } from 'react';

const PALETTE = ['184,149,106', '184,149,106', '142,126,171', '201,139,155', '126,155,184'];

function spawn(width, height, anywhere) {
  const roll = Math.random();
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : height + 10,
    r: Math.random() * 1.5 + 0.35,
    speed: Math.random() * 0.26 + 0.05,
    drift: (Math.random() - 0.5) * 0.16,
    phase: Math.random() * Math.PI * 2,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    kind: roll > 0.92 ? 'heart' : roll > 0.74 ? 'orb' : 'spark',
  };
}

function drawSpark(ctx, particle, alpha) {
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.fillStyle = `rgba(${particle.color},${alpha})`;
  ctx.beginPath();
  const radius = particle.r * 2.5;
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.quadraticCurveTo(0, 0, 0, radius);
  ctx.quadraticCurveTo(0, 0, -radius, 0);
  ctx.quadraticCurveTo(0, 0, 0, -radius);
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx, particle, alpha) {
  const size = particle.r + 1.15;
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.fillStyle = `rgba(${particle.color},${alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(0, 0, -size, 0, -size, size * 0.42);
  ctx.bezierCurveTo(-size, size, 0, size * 1.05, 0, size * 1.25);
  ctx.bezierCurveTo(0, size * 1.05, size, size, size, size * 0.42);
  ctx.bezierCurveTo(size, 0, 0, 0, 0, size * 0.35);
  ctx.fill();
  ctx.restore();
}

export function Particles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = 0;
    let running = true;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 720 ? 28 : 56;
      particles = Array.from({ length: count }, () => spawn(width, height, true));
    };

    const tick = () => {
      if (!running) return;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += particle.drift + Math.sin(particle.phase) * 0.08;
        particle.phase += 0.018;
        if (particle.y < -16 || particle.x < -16 || particle.x > width + 16) {
          Object.assign(particle, spawn(width, height, false));
        }
        const twinkle = 0.28 + (Math.sin(particle.phase) * 0.5 + 0.5) * 0.5;
        if (particle.kind === 'heart') drawHeart(context, particle, twinkle * 0.75);
        else if (particle.kind === 'orb') {
          context.beginPath();
          context.fillStyle = `rgba(${particle.color},${twinkle * 0.28})`;
          context.arc(particle.x, particle.y, particle.r * 3.4, 0, Math.PI * 2);
          context.fill();
        } else {
          drawSpark(context, particle, twinkle);
        }
      });
      frameId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frameId);
        return;
      }
      if (!running) {
        running = true;
        frameId = requestAnimationFrame(tick);
      }
    };

    resize();
    frameId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
