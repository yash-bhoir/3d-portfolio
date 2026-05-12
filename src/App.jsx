import { useCallback, useEffect, useState } from 'react';
import Cursor from './components/Cursor.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import CinematicHero from './components/CinematicHero.jsx';
import StatsStrip from './components/StatsStrip.jsx';
import About from './components/About.jsx';
import Story from './components/Story.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [bootDone, setBootDone] = useState(false);
  const [framesPercent, setFramesPercent] = useState(0);
  const [active, setActive] = useState('');

  const handleLoadProgress = useCallback((p) => setFramesPercent(p), []);
  const handleBootComplete = useCallback(() => setBootDone(true), []);

  useEffect(() => {
    if (!bootDone) return;
    const ids = ['about', 'story', 'skills', 'experience', 'projects', 'contact'];
    const onScroll = () => {
      let cur = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.4 && r.bottom > window.innerHeight * 0.4) {
          cur = id;
          break;
        }
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [bootDone]);

  return (
    <>
      <svg className="noise" xmlns="http://www.w3.org/2000/svg">
        <filter id="n">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
      <div className="page-bg" />

      <Cursor />
      <LoadingScreen framePercent={framesPercent} onComplete={handleBootComplete} />
      <Navbar active={active} ready={bootDone} />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <CinematicHero
          totalFrames={121}
          framePrefix="/frames/frame_"
          frameExt=".jpg"
          scrollHeight="600vh"
          onLoadProgress={handleLoadProgress}
        />
        <StatsStrip />
        <About />
        <Story />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
