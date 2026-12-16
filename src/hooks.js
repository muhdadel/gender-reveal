import { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduce(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduce;
}

export function useReveal(active) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !active) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('in');
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('in');
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return ref;
}

/** Saturday 19 December 2026, 7:00 PM in UTC+2. */
export const EVENT_AT = new Date('2026-12-19T19:00:00+02:00').getTime();

export function getRemaining(now = Date.now()) {
  const diff = EVENT_AT - now;
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const total = Math.floor(diff / 1000);
  return {
    done: false,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function pad(value) {
  return String(value).padStart(2, '0');
}

export function useGuess(storageKey) {
  const [pick, setPick] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === 'girl' || saved === 'boy' ? saved : null;
    } catch {
      return null;
    }
  });
  const [burst, setBurst] = useState(null);

  useEffect(() => {
    if (!burst) return undefined;
    const id = window.setTimeout(() => setBurst(null), 720);
    return () => window.clearTimeout(id);
  }, [burst]);

  const choose = (side) => {
    setPick(side);
    setBurst(side);
    try {
      localStorage.setItem(storageKey, side);
    } catch {
      /* The guess still shows if storage is blocked. */
    }
  };

  return { pick, burst, choose };
}
