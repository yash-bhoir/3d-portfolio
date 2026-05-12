import { Github, Linkedin } from './icons.jsx';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '32px clamp(20px, 4vw, 64px)',
    }}>
      <div style={{
        maxWidth: 1400, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 20,
      }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 16, color: 'var(--text)', letterSpacing: '0.05em' }}>YASH BHOIR</div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 4 }}>
            DESIGNED & BUILT WITH ♥ IN MUMBAI
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[Github, Linkedin].map((I, i) => (
            <a key={i} className="cursor-hover" style={{
              width: 36, height: 36, borderRadius: '50%',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-muted)',
              transition: 'border-color 0.3s ease, color 0.3s ease',
              textDecoration: 'none',
            }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
              <I />
            </a>
          ))}
        </div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.2em' }}>© 2025</div>
      </div>
    </footer>
  );
}
