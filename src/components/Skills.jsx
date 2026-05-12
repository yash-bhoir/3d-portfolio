import { useEffect, useRef, useState } from 'react';
import { BlurFadeUp, SectionLabel } from './shared.jsx';

const CORE_SKILLS = ['JavaScript', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git', 'Three.js', 'SQL', 'Prisma', 'Docker'];
const TOOLS = ['VS Code', 'Postman', 'Figma', 'Docker', 'Git', '.NET', 'C++', 'C#', 'JWT'];
const TOP_SKILLS = [
  { name: 'React', value: 95 },
  { name: 'Node.js', value: 90 },
  { name: 'REST APIs', value: 92 },
  { name: 'TypeScript', value: 88 },
  { name: 'JavaScript', value: 95 },
];

function ScrollMarquee({ items, direction = 'left', speed = 0.25 }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2 - vh / 2;
      setOffset(-center * speed * (direction === 'left' ? 1 : -1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [direction, speed]);
  const tripled = [...items, ...items, ...items];
  return (
    <div ref={ref} style={{ overflow: 'hidden', padding: '8px 0' }}>
      <div style={{
        display: 'flex', gap: 14, whiteSpace: 'nowrap',
        transform: `translateX(${offset}px)`, willChange: 'transform',
      }}>
        {tripled.map((it, i) => (
          <span key={i} className="mono cursor-hover" style={{
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            borderRadius: 999, padding: '10px 22px',
            color: 'var(--text)', fontSize: 12, letterSpacing: '0.05em',
            transition: 'border-color 0.3s ease, color 0.3s ease',
            flexShrink: 0,
          }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)'; }}>
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillBar({ name, value, delay }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return;
    let raf;
    const t = setTimeout(() => {
      const start = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setV(eased * value);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [seen, value, delay]);
  return (
    <div ref={ref} className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{name}</span>
        <span style={{ color: 'var(--accent)' }}>{Math.round(v)}%</span>
      </div>
      <div style={{ height: 2, background: 'var(--border)' }}>
        <div style={{
          height: '100%', width: `${v}%`,
          background: 'linear-gradient(90deg, #FF6B35, #FF8C42)',
          boxShadow: '0 0 10px rgba(0,255,163,0.5)',
          transition: 'width 60ms linear',
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{
      background: 'var(--surface)',
      borderTopLeftRadius: 48, borderTopRightRadius: 48,
      marginTop: -32, paddingTop: 'clamp(80px, 12vh, 140px)',
      paddingBottom: 'clamp(80px, 12vh, 140px)',
      paddingLeft: 'clamp(20px, 4vw, 64px)',
      paddingRight: 'clamp(20px, 4vw, 64px)',
      position: 'relative', zIndex: 10,
    }} data-screen-label="03 Skills">
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <SectionLabel num="02" text="SKILLS" />
        <h2 style={{
          fontWeight: 900, textTransform: 'uppercase',
          fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.9,
          marginBottom: 60,
          fontFamily: "'Space Grotesk', 'Inter', sans-serif",
          letterSpacing: '-0.03em',
        }}>
          <BlurFadeUp delay={0.1}><span style={{ display: 'block' }}>TECH</span></BlurFadeUp>
          <BlurFadeUp delay={0.2}><span className="gradient-text" style={{ display: 'block' }}>ARSENAL</span></BlurFadeUp>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 80 }}>
          <ScrollMarquee items={CORE_SKILLS} direction="left" speed={0.3} />
          <ScrollMarquee items={TOOLS} direction="right" speed={0.3} />
        </div>

        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 24 }}>
          ━━━ TOP PROFICIENCIES
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 720 }}>
          {TOP_SKILLS.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 0.12} />)}
        </div>
      </div>
    </section>
  );
}
