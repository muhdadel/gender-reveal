import { useEffect, useRef, useState } from 'react';
import { Atmosphere } from '../components/Atmosphere';
import { Countdown } from '../components/Countdown';
import { Details } from '../components/Details';
import { Finale } from '../components/Finale';
import { Opening } from '../components/Opening';
import { Particles } from '../components/Particles';
import { Teams } from '../components/Teams';
import { Ultrasound } from '../components/Ultrasound';
import { usePrefersReducedMotion } from '../hooks';
import { IdeasLink } from '../studio/IdeasLink';

export function IdeaOne() {
  const reduce = usePrefersReducedMotion();
  const [phase, setPhase] = useState('sealed');
  const [noteOpen, setNoteOpen] = useState(false);
  const mainRef = useRef(null);
  const lock = useRef(false);

  useEffect(() => {
    document.body.classList.toggle('is-locked', phase !== 'open');
    return () => document.body.classList.remove('is-locked');
  }, [phase]);

  useEffect(() => {
    if (phase !== 'lifting') return undefined;
    const id = window.setTimeout(() => setPhase('open'), 1650);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'open') mainRef.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    if (!noteOpen) return undefined;
    const y = window.scrollY;
    const previous = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };
    document.body.style.position = 'fixed';
    document.body.style.top = `-${y}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    return () => {
      document.body.style.position = previous.position;
      document.body.style.top = previous.top;
      document.body.style.left = previous.left;
      document.body.style.right = previous.right;
      document.body.style.width = previous.width;
      window.scrollTo(0, y);
    };
  }, [noteOpen]);

  useEffect(() => {
    if (phase !== 'open' || reduce) return undefined;
    const nodes = Array.from(document.querySelectorAll('[data-speed]'));
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      nodes.forEach((node) => {
        node.style.transform = `translate3d(0, ${y * Number(node.dataset.speed)}px, 0)`;
      });
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [phase, reduce]);

  const openInvitation = () => {
    if (lock.current || phase !== 'sealed') return;
    lock.current = true;
    window.scrollTo(0, 0);
    setPhase(reduce ? 'open' : 'lifting');
  };

  const awake = phase !== 'sealed';

  return (
    <>
      <IdeasLink />
      <Atmosphere />
      <Particles />
      <Opening phase={phase} onOpen={openInvitation} />
      <main
        ref={mainRef}
        id="invitation"
        tabIndex={-1}
        className={`story ${awake ? 'is-awakening' : ''} ${reduce ? 'is-still' : ''}`}
        inert={phase === 'open' ? undefined : true}
        aria-hidden={phase === 'open' ? undefined : true}
      >
        <Ultrasound />
        <Teams active={phase === 'open'} />
        <Details active={phase === 'open'} />
        <Countdown active={phase === 'open'} />
        <Finale
          active={phase === 'open'}
          open={noteOpen}
          onOpen={() => setNoteOpen(true)}
          onClose={() => setNoteOpen(false)}
        />
      </main>
    </>
  );
}
