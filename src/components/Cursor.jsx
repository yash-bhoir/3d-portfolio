import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setEnabled(true);

    const onMove = (e) => { pos.current.x = e.clientX; pos.current.y = e.clientY; };
    const onOver = (e) => {
      const t = e.target;
      if (t && t.closest && t.closest('a, button, .cursor-hover, input, textarea')) setHover(true);
      else setHover(false);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    let raf;
    const tick = () => {
      pos.current.rx += (pos.current.x - pos.current.rx) * 0.18;
      pos.current.ry += (pos.current.y - pos.current.ry) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.current.x - 4}px, ${pos.current.y - 4}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${pos.current.rx - (hover ? 28 : 16)}px, ${pos.current.ry - (hover ? 28 : 16)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, [hover]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0, width: 8, height: 8, borderRadius: '50%',
        background: '#fff', pointerEvents: 'none', zIndex: 10000, mixBlendMode: 'difference',
      }} />
      <div ref={ringRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: hover ? 56 : 32, height: hover ? 56 : 32, borderRadius: '50%',
        border: `1px solid ${hover ? '#FF6B35' : 'rgba(255,255,255,0.5)'}`,
        pointerEvents: 'none', zIndex: 10000,
        transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease',
      }} />
    </>
  );
}
