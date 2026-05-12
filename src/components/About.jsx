import { useEffect, useRef, useState } from 'react';
import { AnimatedText, BlurFadeUp, Pill, SectionLabel } from './shared.jsx';

export default function About() {
  const monoRef = useRef(null);
  const [py, setPy] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = monoRef.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2 - vh / 2;
      setPy(-center * 0.2);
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
    <section id="about" style={{
      minHeight: '100vh', background: 'var(--bg)',
      padding: 'clamp(80px, 12vh, 140px) clamp(20px, 4vw, 64px)',
      position: 'relative',
    }} data-screen-label="02 About">
      <div className="about-grid" style={{
        display: 'grid', gap: 48, alignItems: 'start',
        gridTemplateColumns: '1fr', maxWidth: 1400, margin: '0 auto',
      }}>
        <div>
          <SectionLabel num="01" text="ABOUT" />
          <h2 style={{
            fontWeight: 900, textTransform: 'uppercase',
            fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.9,
            color: 'var(--text)', marginBottom: 40,
          fontFamily: "'Space Grotesk', 'Inter', sans-serif",
            letterSpacing: '-0.03em',
          }}>
            <BlurFadeUp delay={0.1}><span style={{ display: 'block' }}>THE</span></BlurFadeUp>
            <BlurFadeUp delay={0.2}><span className="gradient-text" style={{ display: 'block' }}>STORY</span></BlurFadeUp>
          </h2>

          <AnimatedText
            text="I'm Yash Bhoir — a Software Developer based in Mumbai, specializing in building production-grade web applications with the MERN stack. Currently a Junior Developer at Konnect Insights, where I lead CMS development and optimize backend systems. I've shipped everything from real-time logistics platforms to 3D e-commerce experiences. Pursuing MCA at Mumbai University with a BSc IT from Somaiya Vidyavihar (8.6 CGPA)."
            style={{
              fontWeight: 300, fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
              color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: 540,
            }}
          />
        </div>

        <div ref={monoRef} style={{ position: 'relative', minHeight: 320 }}>
          <div style={{
            fontWeight: 900, textTransform: 'uppercase',
            fontSize: 'clamp(8rem, 20vw, 18rem)', lineHeight: 0.85,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255, 107, 53, 0.18)',
            transform: `translateY(${py}px) translateX(2vw)`,
            willChange: 'transform',
            letterSpacing: '-0.04em',
            fontFamily: "'Space Grotesk', 'Inter', sans-serif",
          }}>YB</div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
            <Pill>◆ Mumbai, India</Pill>
            <Pill>● Konnect Insights</Pill>
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 1024px) {
          .about-grid { grid-template-columns: 1.2fr 1fr !important; gap: 80px !important; }
        }
      `}</style>
    </section>
  );
}
