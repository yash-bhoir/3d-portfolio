import { useEffect, useRef } from 'react';
import useFrameLoader from '../hooks/useFrameLoader.js';

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
const clamp01 = (v) => clamp(v, 0, 1);

const TEXT_BLOCKS = [
  { id: 'intro', start: 0.05, end: 0.35, fade: 0.08 },
  { id: 'main',  start: 0.25, end: 0.65, fade: 0.08 },
  { id: 'cta',   start: 0.55, end: 0.95, fade: 0.08 },
];

function blockState(progress, { start, end, fade }) {
  if (progress < start - fade || progress > end + fade) {
    return { opacity: 0, ty: 40, blur: 0, visible: false };
  }
  let opacity, ty, blur;
  if (progress < start) {
    const t = (progress - (start - fade)) / fade;
    opacity = t;
    ty = (1 - t) * 40;
    blur = 0;
  } else if (progress > end) {
    const t = (progress - end) / fade;
    opacity = 1 - t;
    ty = -t * 40;
    blur = 0;
  } else {
    opacity = 1;
    ty = 0;
    blur = 0;
  }
  return {
    opacity: clamp01(opacity),
    ty,
    blur: clamp(blur, 0, 8),
    visible: opacity > 0.01,
  };
}

export default function CinematicHero({
  totalFrames = 121,
  framePrefix = '/frames/frame_',
  frameExt = '.jpg',
  scrollHeight = '600vh',
  onLoadProgress,
  onReady,
}) {
  const { images, loadedPercent, isReady } = useFrameLoader(totalFrames, framePrefix, frameExt);

  const scrollBodyRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const hintRef = useRef(null);
  const counterRef = useRef(null);

  const blockRefs = useRef({});
  const setBlockRef = (id) => (el) => {
    if (el) blockRefs.current[id] = el;
  };

  const ctxRef = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const lastFrameRef = useRef(-1);
  const tickingRef = useRef(false);
  const isReadyRef = useRef(false);

  useEffect(() => {
    isReadyRef.current = isReady;
    if (isReady) onReady && onReady();
  }, [isReady, onReady]);

  useEffect(() => {
    if (onLoadProgress) onLoadProgress(loadedPercent);
  }, [loadedPercent, onLoadProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const drawFrame = (img) => {
      const ctx = ctxRef.current;
      if (!ctx || !img || !img.complete || !img.naturalWidth) return;
      const { w, h } = sizeRef.current;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const canvasRatio = w / h;
      const imgRatio = iw / ih;
      let dw, dh, dx, dy;
      if (imgRatio > canvasRatio) {
        dh = h;
        dw = (iw * h) / ih;
        dx = (w - dw) / 2;
        dy = 0;
      } else {
        dw = w;
        dh = (ih * w) / iw;
        dx = 0;
        dy = (h - dh) / 2;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const render = () => {
      tickingRef.current = false;

      const body = scrollBodyRef.current;
      const bodyHeight = body ? body.getBoundingClientRect().height : 0;
      const max = bodyHeight - window.innerHeight;
      const progress = max > 0 ? clamp01(window.scrollY / max) : 0;

      if (isReadyRef.current) {
        const idx = Math.min(
          totalFrames - 1,
          Math.max(0, Math.floor(progress * (totalFrames - 1)))
        );
        if (idx !== lastFrameRef.current) {
          drawFrame(images.current[idx]);
          lastFrameRef.current = idx;
        }
        if (counterRef.current) {
          counterRef.current.textContent =
            `${String(idx + 1).padStart(3, '0')} / ${String(totalFrames).padStart(3, '0')}`;
        }
      }

      if (overlayRef.current) {
        let op = 0;
        if (progress < 0.06) op = 1 - progress / 0.06;
        else if (progress > 0.92) op = (progress - 0.92) / 0.08;
        overlayRef.current.style.opacity = String(clamp01(op));
      }

      if (hintRef.current) {
        hintRef.current.classList.toggle('is-hidden', progress > 0.04);
      }

      for (const block of TEXT_BLOCKS) {
        const el = blockRefs.current[block.id];
        if (!el) continue;
        const { opacity, ty, blur } = blockState(progress, block);
        el.style.opacity = String(opacity);
        el.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0)`;
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
      }
    };

    const scheduleRender = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(render);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctxRef.current = ctx;
      sizeRef.current = { w, h };
      lastFrameRef.current = -1;
    };

    const onResize = () => {
      resize();
      scheduleRender();
    };

    resize();
    scheduleRender();

    window.addEventListener('scroll', scheduleRender, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleRender);
      window.removeEventListener('resize', onResize);
    };
  }, [totalFrames, images]);

  useEffect(() => {
    if (!isReady) return;
    lastFrameRef.current = -1;
    requestAnimationFrame(() => window.dispatchEvent(new Event('scroll')));
  }, [isReady]);

  return (
    <section ref={scrollBodyRef} id="top" className="hero-scroll" style={{ height: scrollHeight }} data-screen-label="01 Hero">
      <div className="hero-stage">
        <canvas ref={canvasRef} className="hero-canvas" />

        <div className="hero-vignette" />
        <div ref={overlayRef} className="hero-overlay-black" />

        <div className="hero-letterbox hero-letterbox-top" />
        <div className="hero-letterbox hero-letterbox-bottom" />

        <div className="hero-corner hero-corner-tl">REC · YASHBHOIR.DEV</div>
        <div className="hero-frame-counter">
          <span className="hero-frame-counter-dot" />
          <span ref={counterRef}>001 / {String(totalFrames).padStart(3, '0')}</span>
        </div>
        <div className="hero-corner hero-corner-bl">MUMBAI · 19°N 72°E</div>
        <div className="hero-corner hero-corner-br">REEL 01 · 2025</div>

        <div className="hero-text-stack">
          <div ref={setBlockRef('intro')} className="hero-block">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span>AVAILABLE FOR WORK</span>
            </div>
            <div className="hero-eyebrow" style={{ marginTop: 40 }}>A FILM BY</div>
            <h1 className="hero-title">YASH BHOIR</h1>
          </div>

          <div ref={setBlockRef('main')} className="hero-block">
            <div className="hero-eyebrow">PRESENTING</div>
            <h2 className="hero-title hero-title-gradient">FULL STACK<br />DEVELOPER</h2>
            <div className="hero-eyebrow" style={{ marginTop: 40 }}>BASED IN MUMBAI</div>
            <p className="hero-tagline">
              Building scalable web experiences with the MERN stack.
              <br />
              Two years shipping production apps that feel alive.
            </p>
          </div>

          <div ref={setBlockRef('cta')} className="hero-block">
            <div className="hero-eyebrow">CONTINUE BELOW</div>
            <h2 className="hero-title hero-title-gradient">EXPLORE<br />THE WORK</h2>
            <div className="hero-cta-row">
              <a href="#projects" className="hero-cta-primary cursor-hover">VIEW PROJECTS</a>
              <a href="#contact" className="hero-cta-ghost cursor-hover">GET IN TOUCH</a>
            </div>
          </div>
        </div>

        <div ref={hintRef} className="hero-scroll-hint">
          <span className="hero-scroll-hint-label">SCROLL</span>
          <span className="hero-scroll-hint-line" />
        </div>
      </div>
    </section>
  );
}
