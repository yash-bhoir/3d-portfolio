import { useEffect, useRef, useState } from 'react';
import { BlurFadeUp, SectionLabel } from './shared.jsx';

const PROJECTS = [
  {
    n: '01', name: 'Product Shipping Software', cat: 'LOGISTICS',
    desc: 'Production logistics app managing shipments, customers, and real-time tracking.',
    tags: ['React', 'Node.js', 'MongoDB'],
    accent: false,
  },
  {
    n: '02', name: 'Jewellery E-Commerce', cat: 'E-COMMERCE',
    desc: 'Responsive online store with browse, filter, and secure checkout.',
    tags: ['React', 'Express', 'MongoDB'],
    accent: false,
  },
  {
    n: '03', name: '3D T-Shirt Store', cat: '3D / WEBGL',
    desc: '3D product customization with Three.js — design and preview apparel live.',
    tags: ['React', 'Three.js', 'Node.js'],
    accent: true,
  },
  {
    n: '04', name: 'CMS Internal Tool', cat: 'INTERNAL TOOL',
    desc: 'Led architecture of content management system used across Konnect Insights.',
    tags: ['MERN', 'REST APIs', 'Analytics'],
    accent: false,
  },
];

function ImagePlaceholder({ label, height, accent }) {
  return (
    <div style={{
      width: '100%', height,
      background: 'linear-gradient(135deg, #111111, #1A1A1A)',
      borderRadius: 28,
      border: `1px solid ${accent ? 'var(--border-glow)' : 'var(--border)'}`,
      position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
        <defs>
          <pattern id={`grid-${label}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${label})`} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at 30% 30%, rgba(0,255,163,${accent ? 0.12 : 0.04}) 0%, transparent 60%)`,
      }} />
      <div className="mono" style={{
        fontSize: 10, color: 'var(--text-muted)',
        letterSpacing: '0.3em', textTransform: 'uppercase',
        position: 'relative', zIndex: 2, textAlign: 'center', padding: 20,
      }}>{label}</div>
    </div>
  );
}

function ProjectCard({ p, index, total }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  const targetScale = 1 - (total - 1 - index) * 0.04;
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p2 = Math.min(1, Math.max(0, (vh - rect.top) / vh));
      setScale(1 + (targetScale - 1) * p2);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetScale]);

  return (
    <div ref={ref} style={{ height: '90vh', position: 'sticky', top: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
      <div style={{
        background: 'var(--bg)',
        border: `1px solid ${p.accent ? 'var(--border-glow)' : 'var(--border)'}`,
        borderRadius: 40,
        padding: 'clamp(20px, 3vw, 40px)',
        width: '100%', maxWidth: 1200,
        position: 'sticky',
        top: `calc(7rem + ${index * 32}px)`,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        willChange: 'transform',
        boxShadow: p.accent ? '0 0 60px rgba(0,255,163,0.08)' : 'none',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20, marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div className="mono" style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 900,
              color: 'rgba(255,255,255,0.06)', lineHeight: 0.9,
            }}>{p.n}</div>
            <span className="mono" style={{
              fontSize: 10, color: 'var(--accent)',
              border: '1px solid var(--border-glow)',
              borderRadius: 999, padding: '5px 14px',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              boxShadow: p.accent ? '0 0 20px rgba(0,255,163,0.3)' : 'none',
            }}>[{p.cat}]</span>
          </div>
          <div style={{ flex: 1, minWidth: 0, paddingLeft: 12 }}>
            <div style={{
              fontWeight: 900, fontSize: 'clamp(1.3rem, 3vw, 2.3rem)',
              color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '-0.01em', lineHeight: 1.05,
              fontFamily: "'Space Grotesk', 'Inter', sans-serif",
            }}>{p.name}</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
              {p.tags.map(t => (
                <span key={t} className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.15em' }}>{t.toUpperCase()}</span>
              ))}
            </div>
          </div>
          <a className="cursor-hover" style={{
            padding: '10px 24px', borderRadius: 999,
            border: '1px solid var(--border)',
            color: 'var(--text-muted)', fontSize: 11,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            fontFamily: 'DM Mono, monospace', cursor: 'pointer',
            transition: 'border-color 0.3s ease, color 0.3s ease',
            textDecoration: 'none',
          }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
            VIEW PROJECT
          </a>
        </div>

        <div style={{ fontWeight: 300, fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 24, maxWidth: 720 }}>
          {p.desc}
        </div>

        <div className="card-images" style={{ display: 'grid', gridTemplateColumns: '40fr 60fr', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ImagePlaceholder label={`${p.name} · DASHBOARD VIEW`} height="clamp(120px, 14vw, 200px)" accent={p.accent} />
            <ImagePlaceholder label={`${p.tags.join(' · ')}`} height="clamp(140px, 18vw, 280px)" accent={p.accent} />
          </div>
          <div>
            <ImagePlaceholder label={`${p.name} · HERO`} height="100%" accent={p.accent} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{
      background: 'var(--surface)',
      borderTopLeftRadius: 48, borderTopRightRadius: 48,
      marginTop: -32,
      padding: 'clamp(80px, 12vh, 140px) clamp(20px, 4vw, 64px) 60px',
      position: 'relative', zIndex: 10,
    }} data-screen-label="05 Projects">
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <SectionLabel num="04" text="WORK" />
        <h2 style={{
          fontWeight: 900, textTransform: 'uppercase',
          fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.9,
          marginBottom: 80,
          fontFamily: "'Space Grotesk', 'Inter', sans-serif",
          letterSpacing: '-0.03em',
        }}>
          <BlurFadeUp delay={0.1}><span style={{ display: 'block' }}>FEATURED</span></BlurFadeUp>
          <BlurFadeUp delay={0.2}><span className="gradient-text" style={{ display: 'block' }}>PROJECTS</span></BlurFadeUp>
        </h2>

        <div>
          {PROJECTS.map((p, i) => <ProjectCard key={p.n} p={p} index={i} total={PROJECTS.length} />)}
        </div>
      </div>
    </section>
  );
}
