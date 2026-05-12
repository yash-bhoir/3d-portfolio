import { StatCounter } from './shared.jsx';

const STATS = [
  { num: 2, suffix: '+', label: 'Years Experience' },
  { num: 10, suffix: '+', label: 'Projects Shipped' },
  { num: 8.6, suffix: '', label: 'CGPA', decimals: 1 },
  { num: 15, suffix: '+', label: 'Technologies' },
];

export default function StatsStrip() {
  return (
    <section style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '36px clamp(20px, 4vw, 64px)',
      position: 'relative', zIndex: 2,
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 0, maxWidth: 1400, margin: '0 auto' }}>
        {STATS.map((s, i) => (
          <div key={s.label} style={{
            padding: '8px 24px',
            borderLeft: i === 0 ? 'none' : '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start',
          }}>
            <div className="gradient-text" style={{ fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1 }}>
              <StatCounter target={s.num} suffix={s.suffix} decimals={s.decimals || 0} />
            </div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
