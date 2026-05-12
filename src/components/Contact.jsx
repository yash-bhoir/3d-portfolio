import { useState } from 'react';
import { BlurFadeUp, FadeIn, SectionLabel, Spinner } from './shared.jsx';
import { Mail, MapPin, Phone } from './icons.jsx';

const CONTACT_CARDS = [
  { Icon: Mail, label: 'EMAIL', value: 'yash51217@email.com' },
  { Icon: Phone, label: 'PHONE', value: '+91-8411097644' },
  { Icon: MapPin, label: 'LOCATION', value: 'Mumbai, India' },
];

function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1400);
  };

  const labelStyle = {
    display: 'block', fontSize: 10, color: 'var(--text-muted)',
    letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8,
  };
  const inputStyle = {
    width: '100%', borderRadius: 12, padding: '14px 20px',
    fontSize: 15, fontWeight: 300,
  };

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 640, margin: '0 auto' }}>
      <div>
        <label className="mono" style={labelStyle}>NAME</label>
        <input value={state.name} onChange={e => setState(s => ({ ...s, name: e.target.value }))}
          className="field-input" style={inputStyle} placeholder="Your name" />
      </div>
      <div>
        <label className="mono" style={labelStyle}>EMAIL</label>
        <input type="email" value={state.email} onChange={e => setState(s => ({ ...s, email: e.target.value }))}
          className="field-input" style={inputStyle} placeholder="you@domain.com" />
      </div>
      <div>
        <label className="mono" style={labelStyle}>MESSAGE</label>
        <textarea value={state.message} onChange={e => setState(s => ({ ...s, message: e.target.value }))}
          className="field-input" style={{ ...inputStyle, minHeight: 140, resize: 'vertical' }}
          placeholder="Tell me about the project..." />
      </div>
      <button type="submit" disabled={sending || sent} className="cursor-hover" style={{
        padding: '16px 28px', borderRadius: 12,
        background: sent ? 'var(--surface)' : 'linear-gradient(135deg, #FF6B35, #FF8C42)',
        color: sent ? 'var(--accent)' : '#080808',
        fontWeight: 500, fontSize: 15,
        textTransform: 'uppercase', letterSpacing: '0.15em',
        border: sent ? '1px solid var(--border-glow)' : 'none',
        cursor: sending ? 'wait' : 'pointer',
        transition: 'transform 0.3s ease, filter 0.3s ease',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 12,
      }} onMouseEnter={e => { if (!sent && !sending) { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.filter = 'brightness(1.05)'; } }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'brightness(1)'; }}>
        {sent ? '✓ MESSAGE RECEIVED' : sending ? (<><Spinner /> SENDING...</>) : 'SEND MESSAGE'}
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" style={{
      background: 'var(--bg)',
      padding: 'clamp(80px, 12vh, 140px) clamp(20px, 4vw, 64px)',
      minHeight: '100vh',
    }} data-screen-label="06 Contact">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-block' }}>
            <SectionLabel num="05" text="CONTACT" />
          </div>
          <h2 style={{
            fontWeight: 900, textTransform: 'uppercase',
            fontSize: 'clamp(5rem, 16vw, 13rem)', lineHeight: 0.88,
            letterSpacing: '-0.03em', marginTop: 16,
            fontFamily: "'Space Grotesk', 'Inter', sans-serif",
          }}>
            <BlurFadeUp delay={0.05}><span style={{ display: 'block', color: 'var(--text)' }}>LET'S</span></BlurFadeUp>
            <BlurFadeUp delay={0.15}><span className="gradient-text" style={{ display: 'block' }}>BUILD</span></BlurFadeUp>
          </h2>
          <BlurFadeUp delay={0.25}>
            <p style={{
              fontWeight: 300, fontSize: 'clamp(1rem, 1.6vw, 1.15rem)',
              color: 'var(--text-muted)', maxWidth: 480,
              margin: '24px auto 0', lineHeight: 1.7,
            }}>
              Ready to build something great? Whether it's a full-stack project, freelance gig, or just a tech conversation — let's talk.
            </p>
          </BlurFadeUp>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16, maxWidth: 720, margin: '0 auto 80px',
        }}>
          {CONTACT_CARDS.map((c, i) => (
            <FadeIn key={c.label} delay={i * 0.08}>
              <a className="glow-on-hover cursor-hover" style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16, padding: 24,
                display: 'flex', flexDirection: 'column', gap: 12,
                cursor: 'pointer', textDecoration: 'none',
              }}>
                <div style={{ color: 'var(--accent)' }}><c.Icon /></div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{c.label}</div>
                <div style={{ fontWeight: 500, fontSize: 15, color: 'var(--text)' }}>{c.value}</div>
              </a>
            </FadeIn>
          ))}
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
