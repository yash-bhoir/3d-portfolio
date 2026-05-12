import { useEffect, useState } from 'react';

const STATUS_WORDS = ['LOADING', 'COMPILING', 'DEPLOYING', 'ONLINE'];

export default function LoadingScreen({ framePercent = 0, onComplete }) {
  const [count, setCount] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const minDur = 2400;
    let raf;
    const tick = (t) => {
      const elapsed = t - start;
      const timeP = Math.min(1, elapsed / minDur);
      const blended = Math.min(timeP, Math.max(framePercent / 100, timeP * 0.7));
      setCount(Math.floor(blended * 100));
      if (timeP < 1 || framePercent < 100) raf = requestAnimationFrame(tick);
      else {
        setCount(100);
        setTimeout(() => setExiting(true), 300);
        setTimeout(() => { setDone(true); onComplete && onComplete(); }, 300 + 600);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [framePercent, onComplete]);

  useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => Math.min(i + 1, STATUS_WORDS.length - 1)), 700);
    return () => clearInterval(id);
  }, []);

  if (done) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#080808', zIndex: 9999,
      opacity: exiting ? 0 : 1, transform: exiting ? 'translateY(-30px)' : 'translateY(0)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: 'clamp(24px, 4vw, 56px)',
    }}>
      <div className="mono" style={{
        fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.3em',
        animation: 'blurFadeUp 0.7s ease forwards',
      }}>
        <div>YASHBHOIR.DEV</div>
        <div style={{ marginTop: 6 }}>SYSTEM INITIALIZING...</div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div className="gradient-text" style={{
          fontWeight: 900, fontSize: 'clamp(3rem, 10vw, 8rem)',
          letterSpacing: '-0.02em', lineHeight: 1, textAlign: 'center',
          fontFamily: "'Space Grotesk', 'Inter', sans-serif",
        }}>
          {STATUS_WORDS[wordIdx]}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18 }}>
          <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.3em' }}>
            <div>BOOT SEQUENCE</div>
            <div style={{ marginTop: 4, color: 'var(--accent)' }}>✓ OK</div>
          </div>
          <div className="mono" style={{
            fontSize: 'clamp(4rem, 13vw, 11rem)', color: 'var(--text)',
            fontVariantNumeric: 'tabular-nums', lineHeight: 0.9,
          }}>
            {String(count).padStart(3, '0')}
          </div>
        </div>
        <div style={{ height: 2, width: '100%', background: 'var(--border)' }}>
          <div style={{
            height: '100%', width: '100%',
            background: 'linear-gradient(90deg, #FF6B35 0%, #FF8C42 100%)',
            transformOrigin: 'left',
            transform: `scaleX(${count / 100})`,
            boxShadow: '0 0 12px rgba(0,255,163,0.5)',
            transition: 'transform 0.15s linear',
          }} />
        </div>
      </div>
    </div>
  );
}
