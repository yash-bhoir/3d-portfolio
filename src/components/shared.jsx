import { useEffect, useMemo, useRef, useState } from 'react';

const EASING = 'cubic-bezier(0.25,0.1,0.25,1)';

export function FadeIn({
  children, as = 'div', delay = 0, duration = 0.8, x = 0, y = 30,
  className = '', style = {}, once = true, ...rest
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (shown && once) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { setShown(true); if (once) io.disconnect(); break; }
        else if (!once) setShown(false);
      }
    }, { rootMargin: '60px', threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [shown, once]);
  const Tag = as;
  const off = `translate3d(${x}px, ${y}px, 0)`;
  return (
    <Tag ref={ref} className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? 'translate3d(0,0,0)' : off,
        transition: `opacity ${duration}s ${EASING} ${delay}s, transform ${duration}s ${EASING} ${delay}s`,
        willChange: 'opacity, transform',
      }} {...rest}>{children}</Tag>
  );
}

export function BlurFadeUp({ children, delay = 0, duration = 0.9, as = 'div', className = '', style = {} }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { setShown(true); io.disconnect(); break; }
    }, { rootMargin: '60px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref} className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        filter: shown ? 'blur(0)' : 'blur(16px)',
        transform: shown ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity ${duration}s ${EASING} ${delay}s, filter ${duration}s ${EASING} ${delay}s, transform ${duration}s ${EASING} ${delay}s`,
      }}>{children}</Tag>
  );
}

export function AnimatedText({ text, className = '', style = {} }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const chars = useMemo(() => text.split(''), [text]);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.15;
      const total = (start - end) + rect.height;
      const traveled = start - rect.top;
      setProgress(Math.min(1, Math.max(0, traveled / total)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <p ref={ref} className={className} style={style}>
      {chars.map((ch, i) => {
        const start = i / chars.length;
        const end = (i + 1) / chars.length;
        const local = Math.min(1, Math.max(0, (progress - start) / (end - start)));
        const opacity = 0.15 + 0.85 * local;
        return <span key={i} style={{ opacity }}>{ch}</span>;
      })}
    </p>
  );
}

export function StatCounter({ target, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting && !seen) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    const dur = 1200;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * target);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
}

export function SectionLabel({ num, text }) {
  return (
    <BlurFadeUp>
      <div className="mono" style={{
        fontSize: 11, color: 'var(--accent)', letterSpacing: '0.3em', textTransform: 'uppercase',
        paddingLeft: 12, borderLeft: '2px solid var(--accent)', marginBottom: 24,
      }}>{num} — {text}</div>
    </BlurFadeUp>
  );
}

export function Pill({ children }) {
  return (
    <div className="mono" style={{
      padding: '8px 16px', borderRadius: 999,
      border: '1px solid var(--border)',
      color: 'var(--text-muted)', fontSize: 11,
      letterSpacing: '0.05em',
    }}>{children}</div>
  );
}

export function Spinner() {
  return (
    <span style={{
      width: 14, height: 14, borderRadius: '50%',
      border: '2px solid rgba(8,8,8,0.3)', borderTopColor: '#080808',
      animation: 'spin 0.8s linear infinite', display: 'inline-block',
    }} />
  );
}

export function StaggerWord({ text, delay, color, gradient }) {
  const words = text.split(' ');
  return (
    <span style={{ display: 'block', overflow: 'hidden' }}>
      {words.map((w, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', marginRight: i < words.length - 1 ? '0.25em' : 0 }}>
          <span className={gradient ? 'gradient-text' : ''} style={{
            display: 'inline-block', color: gradient ? undefined : (color || 'inherit'),
            animation: `heroIn 1s ${EASING} ${delay + i * 0.12}s both`,
          }}>{w}</span>
        </span>
      ))}
      <style>{`@keyframes heroIn { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </span>
  );
}
