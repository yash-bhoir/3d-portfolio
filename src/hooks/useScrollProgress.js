import { useEffect, useRef, useState } from 'react';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(0);
  const pendingRef = useRef(false);

  useEffect(() => {
    const compute = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(clamp01(p));
      pendingRef.current = false;
    };

    const onScroll = () => {
      if (pendingRef.current) return;
      pendingRef.current = true;
      rafRef.current = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return progress;
}
