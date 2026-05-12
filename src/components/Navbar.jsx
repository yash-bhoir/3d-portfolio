const NAV_ITEMS = ['About', 'Story', 'Skills', 'Experience', 'Projects', 'Contact'];

export default function Navbar({ active, ready }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: 'clamp(16px, 2.5vw, 24px) clamp(20px, 4vw, 64px)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      opacity: ready ? 1 : 0, transform: ready ? 'translateY(0)' : 'translateY(-12px)',
      transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
      WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)',
      background: 'linear-gradient(to bottom, rgba(8,8,8,0.7), rgba(8,8,8,0))',
    }}>
      <a href="#top" style={{
        width: 40, height: 40, borderRadius: '50%',
        border: '1px solid var(--border-glow)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 900, fontSize: 16, letterSpacing: '0.05em',
        transition: 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)',
        textDecoration: 'none',
      }} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(360deg)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}>
        <span style={{ color: 'var(--accent)' }}>Y</span>
        <span style={{ color: 'var(--text)' }}>B</span>
      </a>

      <div className="mono nav-items" style={{
        display: 'flex', gap: 36, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
      }}>
        {NAV_ITEMS.map(n => (
          <a key={n} href={`#${n.toLowerCase()}`}
            className={`nav-link ${active === n.toLowerCase() ? 'active' : ''}`}
            style={{
              color: active === n.toLowerCase() ? 'var(--accent)' : 'var(--text-muted)',
              transition: 'color 0.3s ease', textDecoration: 'none',
            }}>
            {n}
          </a>
        ))}
      </div>

      <a href="#contact" className="mono" style={{
        padding: '8px 24px', borderRadius: 999,
        border: '1px solid var(--border-glow)',
        fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'var(--text)', background: 'transparent',
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        textDecoration: 'none',
      }} onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(0,255,163,0.1)';
        e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,163,0.2)';
      }} onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.boxShadow = 'none';
      }}>HIRE ME</a>

      <style>{`
        @media (max-width: 768px) { .nav-items { display: none !important; } }
      `}</style>
    </nav>
  );
}
