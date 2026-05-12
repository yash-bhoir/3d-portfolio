import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const STORY_CHAPTERS = [
  {
    title: '01 — ORIGIN',
    body: "Mumbai, 2020. A kid with a laptop and a CS textbook discovers that anything in his head can be willed into existence with code. The keyboard becomes a paintbrush.",
  },
  {
    title: '02 — FOUNDATIONS',
    body: "Three years at Somaiya Vidyavihar. 8.6 CGPA. Algorithms, networks, databases — the grammar of the craft. Late nights debugging recursion. First taste of shipping.",
  },
  {
    title: '03 — INTO PRODUCTION',
    body: "June 2023 — Konnect Insights. Junior dev to CMS lead. MongoDB queries optimized. Bug reports cut by 30%. Real users, real impact, real stakes.",
  },
  {
    title: '04 — THE STACK',
    body: "MERN, deeply. TypeScript for safety. Three.js for spectacle. Docker for shipping. Twelve technologies, ten projects, one obsession: things that work and feel alive.",
  },
  {
    title: "05 — WHAT'S NEXT",
    body: "MCA at Mumbai University. Building toward distributed systems and applied ML. Open to the next great team — the next chapter is unwritten.",
  },
];

function ThreeStoryScene({ progressRef, chapterRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x080808, 6, 18);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambient);
    const key = new THREE.PointLight(0xFF6B35, 2.5, 20);
    key.position.set(3, 2, 3);
    scene.add(key);
    const rim = new THREE.PointLight(0xFF8C42, 1.6, 20);
    rim.position.set(-3, -1, 2);
    scene.add(rim);
    const back = new THREE.PointLight(0xffffff, 1, 12);
    back.position.set(0, 0, -4);
    scene.add(back);

    const geos = [
      new THREE.TetrahedronGeometry(1.0, 0),
      new THREE.OctahedronGeometry(1.0, 0),
      new THREE.IcosahedronGeometry(1.0, 0),
      new THREE.DodecahedronGeometry(1.0, 0),
      new THREE.IcosahedronGeometry(1.0, 1),
    ];
    const edgeGeos = geos.map(g => new THREE.EdgesGeometry(g, 1));

    const mat = new THREE.MeshStandardMaterial({
      color: 0x0c0f12,
      emissive: 0xFF6B35,
      emissiveIntensity: 0.04,
      metalness: 0.95,
      roughness: 0.28,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });
    const mesh = new THREE.Mesh(geos[0], mat);
    scene.add(mesh);

    const edgeMat = new THREE.LineBasicMaterial({ color: 0xFF6B35, transparent: true, opacity: 0.55 });
    const edges = new THREE.LineSegments(edgeGeos[0], edgeMat);
    scene.add(edges);

    const ringGeo = new THREE.TorusGeometry(2.0, 0.005, 8, 128);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xFF8C42, transparent: true, opacity: 0.35 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    scene.add(ring);

    const satGroup = new THREE.Group();
    const satMat = new THREE.MeshBasicMaterial({ color: 0xFF6B35 });
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), satMat);
      const a = (i / 3) * Math.PI * 2;
      s.position.set(Math.cos(a) * 2, Math.sin(a) * 0.6, Math.sin(a) * 2);
      satGroup.add(s);
    }
    scene.add(satGroup);

    const particleCount = 320;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.018, transparent: true, opacity: 0.55 });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    let currentChapter = 0;
    let smoothProg = 0;
    let raf;
    let running = true;

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const tick = () => {
      if (!running) return;
      const target = progressRef.current || 0;
      smoothProg += (target - smoothProg) * 0.08;

      const ch = chapterRef.current || 0;
      if (ch !== currentChapter) {
        currentChapter = ch;
        mesh.geometry = geos[ch];
        edges.geometry = edgeGeos[ch];
      }

      const t = performance.now() * 0.0003;
      mesh.rotation.x = smoothProg * Math.PI * 1.5 + t * 0.4;
      mesh.rotation.y = smoothProg * Math.PI * 2 + t;
      edges.rotation.copy(mesh.rotation);
      satGroup.rotation.y = -t * 1.2;
      satGroup.rotation.x = t * 0.3;
      ring.rotation.z = t * 0.4;

      camera.position.z = 9 - smoothProg * 0.8;
      camera.position.x = Math.sin(smoothProg * Math.PI * 2) * 0.4;
      camera.position.y = -0.6 + Math.sin(smoothProg * Math.PI) * 0.2;
      camera.lookAt(0, 0, 0);

      points.rotation.y += 0.0008;
      points.rotation.x += 0.0003;

      mat.emissiveIntensity = 0.04 + Math.sin(smoothProg * Math.PI) * 0.06;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      geos.forEach(g => g.dispose());
      edgeGeos.forEach(g => g.dispose());
      ringGeo.dispose();
      ringMat.dispose();
      satMat.dispose();
      mat.dispose();
      edgeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, [progressRef, chapterRef]);

  return <div ref={mountRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />;
}

function SectionDrum({ activeChapter }) {
  const labels = STORY_CHAPTERS.map(c => c.title.split('— ')[1] || c.title);
  const itemH = 56;
  return (
    <div style={{
      position: 'relative', height: itemH, overflow: 'hidden',
      maskImage: 'linear-gradient(180deg, transparent, #000 30%, #000 70%, transparent)',
      WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 30%, #000 70%, transparent)',
    }}>
      <div style={{
        transform: `translateY(${-activeChapter * itemH}px)`,
        transition: 'transform 0.7s cubic-bezier(0.65,0,0.35,1)',
      }}>
        {labels.map((l, i) => (
          <div key={i} className="mono" style={{
            height: itemH, display: 'flex', alignItems: 'center',
            fontSize: 11, letterSpacing: '0.3em', color: 'var(--accent)',
            textTransform: 'uppercase',
          }}>
            <span style={{ marginRight: 16, opacity: 0.4 }}>{String(i + 1).padStart(2, '0')}</span>
            <span>VIEW {l}</span>
            <span style={{ marginLeft: 16, opacity: 0.3 }}>→</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Story() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const progressRef = useRef(0);
  const chapterRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const traveled = -rect.top;
      const p = Math.min(1, Math.max(0, traveled / total));
      progressRef.current = p;
      setProgress(p);
      const ch = Math.min(STORY_CHAPTERS.length - 1, Math.floor(p * STORY_CHAPTERS.length));
      chapterRef.current = ch;
      setActiveChapter(ch);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const headlines = ['ORIGIN', 'FOUNDATIONS', 'PRODUCTION', 'THE STACK', 'WHAT NEXT'];

  return (
    <section ref={ref} id="story" style={{
      background: 'var(--bg)',
      position: 'relative',
      height: `${STORY_CHAPTERS.length * 110}vh`,
      paddingLeft: 'clamp(20px, 4vw, 64px)',
      paddingRight: 'clamp(20px, 4vw, 64px)',
    }} data-screen-label="03 Story">
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <ThreeStoryScene progressRef={progressRef} chapterRef={chapterRef} />
        </div>

        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 90% 80% at 50% 50%, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.92) 100%)',
        }} />
        <svg style={{ position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none' }} width="100%" height="100%">
          <defs>
            <pattern id="story-grid-bg" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#story-grid-bg)" />
        </svg>

        <div style={{
          position: 'absolute', inset: 0,
          padding: 'clamp(80px, 10vh, 120px) clamp(20px, 4vw, 64px) clamp(40px, 6vh, 64px)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          maxWidth: 1500, margin: '0 auto', pointerEvents: 'none',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="mono" style={{
                fontSize: 11, color: 'var(--accent)', letterSpacing: '0.3em', textTransform: 'uppercase',
                paddingLeft: 12, borderLeft: '2px solid var(--accent)', marginBottom: 18,
              }}>02 — STORY / SCROLL TO PLAY</div>
              <SectionDrum activeChapter={activeChapter} />
            </div>
            <div className="mono" style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.3em' }}>CHAPTER</div>
              <div style={{
                fontWeight: 900, fontSize: 'clamp(3rem, 6vw, 5rem)',
                color: 'var(--text)', lineHeight: 1, fontVariantNumeric: 'tabular-nums',
                letterSpacing: '-0.02em',
              }}>
                {String(activeChapter + 1).padStart(2, '0')}
                <span style={{ color: 'var(--text-muted)', fontWeight: 300, fontSize: '0.5em', marginLeft: 8 }}>/{String(STORY_CHAPTERS.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative', height: 'clamp(140px, 24vh, 240px)' }}>
            {headlines.map((h, i) => {
              const isActive = i === activeChapter;
              return (
                <h2 key={i} style={{
                  position: 'absolute', inset: 0,
                  fontWeight: 700, textTransform: 'uppercase',
                  fontSize: 'clamp(4rem, 16vw, 14rem)',
                  lineHeight: 0.85, letterSpacing: '-0.04em',
                  color: 'var(--text)',
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'translateY(0)' : i < activeChapter ? 'translateY(-40px)' : 'translateY(40px)',
                  filter: isActive ? 'blur(0)' : 'blur(20px)',
                  transition: 'opacity 0.7s ease, transform 0.7s ease, filter 0.7s ease',
                  textShadow: '0 0 60px rgba(255, 107, 53, 0.15)',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                }}>
                  <span className="gradient-text">{h}</span>
                </h2>
              );
            })}
          </div>

          <div className="story-bottom" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32, alignItems: 'end' }}>
            <div style={{ position: 'relative', minHeight: 140, pointerEvents: 'auto' }}>
              {STORY_CHAPTERS.map((ch, i) => {
                const isActive = i === activeChapter;
                return (
                  <div key={i} style={{
                    position: 'absolute', inset: 0,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'translateY(0)' : i < activeChapter ? 'translateY(-20px)' : 'translateY(20px)',
                    filter: isActive ? 'blur(0)' : 'blur(8px)',
                    transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s, filter 0.6s ease 0.1s',
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}>
                    <div className="mono" style={{
                      fontSize: 10, letterSpacing: '0.3em', color: 'var(--accent)', marginBottom: 12,
                    }}>{ch.title}</div>
                    <p style={{
                      fontWeight: 300, fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
                      color: 'var(--text)', lineHeight: 1.6, maxWidth: 560,
                    }}>{ch.body}</p>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, pointerEvents: 'auto' }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.3em', display: 'flex', justifyContent: 'space-between' }}>
                <span>NARRATIVE FEED</span>
                <span style={{ color: 'var(--accent)' }}>T+ {(progress * 100).toFixed(1)}%</span>
              </div>
              <div style={{ height: 2, background: 'var(--border)', position: 'relative' }}>
                <div style={{
                  position: 'absolute', inset: 0, width: `${progress * 100}%`,
                  background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                  boxShadow: '0 0 10px rgba(0,255,163,0.5)',
                }} />
                {STORY_CHAPTERS.map((_, i) => (
                  <div key={i} style={{
                    position: 'absolute', top: -3,
                    left: `${(i / (STORY_CHAPTERS.length - 1)) * 100}%`,
                    width: 8, height: 8, borderRadius: '50%',
                    transform: 'translateX(-50%)',
                    background: i <= activeChapter ? 'var(--accent)' : 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    transition: 'background 0.3s ease',
                  }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 900px) {
          .story-bottom { grid-template-columns: 1.4fr 1fr !important; gap: 80px !important; }
        }
      `}</style>
    </section>
  );
}
