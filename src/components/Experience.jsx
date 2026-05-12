import { BlurFadeUp, FadeIn, SectionLabel } from './shared.jsx';

const EXPERIENCE = [
  {
    period: 'Jun 2023 — Present',
    role: 'Junior Software Developer',
    company: 'Konnect Insights · Mumbai',
    bullets: [
      'Built scalable web apps with the MERN stack',
      'Led CMS tool used across departments',
      'Optimized MongoDB queries, boosted performance',
      'Reduced bug reports by 30%',
    ],
    color: 'var(--accent)',
    pulse: true,
  },
  {
    period: '2022 — Present',
    role: 'Freelance Full-Stack Developer',
    company: 'Independent · Remote',
    bullets: [
      'Shipped 6+ client projects across e-commerce and dashboards',
      'Owned scope, design handoff, deployment',
      'Three.js + React for interactive 3D experiences',
    ],
    color: 'var(--accent-2)',
  },
  {
    period: '2024 — 2026',
    role: 'Master of Computer Applications',
    company: 'Mumbai University',
    bullets: ['Specializing in distributed systems and applied ML.'],
    color: 'var(--accent-warm)',
  },
  {
    period: '2020 — 2023',
    role: 'BSc Information Technology',
    company: 'Somaiya Vidyavihar',
    bullets: ['Graduated with 8.6 CGPA. Foundations in algorithms, networks and databases.'],
    color: 'var(--accent-warm)',
    cgpa: '8.6 CGPA',
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{
      background: 'var(--bg)',
      padding: 'clamp(80px, 12vh, 140px) clamp(20px, 4vw, 64px)',
    }} data-screen-label="04 Experience">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionLabel num="03" text="JOURNEY" />
        <h2 style={{
          fontWeight: 900, textTransform: 'uppercase',
          fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.9,
          marginBottom: 64,
          fontFamily: "'Space Grotesk', 'Inter', sans-serif",
          letterSpacing: '-0.03em',
        }}>
          <BlurFadeUp delay={0.1}><span style={{ display: 'block' }}>MY</span></BlurFadeUp>
          <BlurFadeUp delay={0.2}><span className="gradient-text" style={{ display: 'block' }}>TIMELINE</span></BlurFadeUp>
        </h2>

        <div style={{ position: 'relative', paddingLeft: 32 }}>
          <div style={{ position: 'absolute', left: 7, top: 6, bottom: 6, width: 1, background: 'var(--border)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
            {EXPERIENCE.map((e, i) => (
              <FadeIn key={i} delay={i * 0.12} y={0} x={-30}>
                <div style={{ position: 'relative' }}>
                  <span className={e.pulse ? 'pulse-dot' : ''} style={{
                    position: 'absolute', left: -32, top: 8,
                    width: 15, height: 15, borderRadius: '50%',
                    background: e.color,
                    boxShadow: `0 0 14px ${e.color}`,
                    border: '3px solid var(--bg)',
                  }} />
                  <div className="mono" style={{ fontSize: 11, color: e.color, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 6 }}>
                    {e.period}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
                    <div style={{ fontWeight: 500, fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
                      {e.role}
                    </div>
                    {e.cgpa && (
                      <span className="mono" style={{
                        background: 'rgba(245,158,11,0.1)',
                        border: '1px solid rgba(245,158,11,0.3)',
                        color: 'var(--accent-warm)',
                        borderRadius: 999, padding: '2px 10px', fontSize: 10, letterSpacing: '0.15em',
                      }}>{e.cgpa}</span>
                    )}
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.05em', marginTop: 4, marginBottom: 14 }}>
                    {e.company}
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {e.bullets.map((b, j) => (
                      <li key={j} style={{
                        fontWeight: 300, fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.6,
                        display: 'flex', gap: 12, alignItems: 'flex-start',
                      }}>
                        <span style={{ color: e.color, flexShrink: 0 }}>▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
