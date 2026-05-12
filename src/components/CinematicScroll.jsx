import { useEffect, useRef } from 'react';
import useFrameLoader from '../hooks/useFrameLoader.js';
import LoadingScreen from './LoadingScreen.jsx';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function CinematicScroll({
  totalFrames = 300,
  framePrefix = '/frames/frame_',
  frameExt = '.jpg',
  displayText = 'Your Name',
  scrollHeight = '600vh',
}) {
  const { images, loadedPercent, isReady } = useFrameLoader(totalFrames, framePrefix, frameExt);

  const canvasRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const overlayRef = useRef(null);
  const textRef = useRef(null);
  const hintRef = useRef(null);
  const debugRef = useRef(null);

  const ctxRef = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const lastFrameRef = useRef(-1);
  const tickingRef = useRef(false);
  const isReadyRef = useRef(false);

  useEffect(() => {
    isReadyRef.current = isReady;
  }, [isReady]);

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
      }

      if (overlayRef.current) {
        let op = 0;
        if (progress < 0.08) op = 1 - progress / 0.08;
        else if (progress > 0.88) op = (progress - 0.88) / 0.12;
        overlayRef.current.style.opacity = String(Math.min(1, Math.max(0, op)));
      }

      if (textRef.current) {
        const visible = progress >= 0.4 && progress <= 0.75;
        textRef.current.classList.toggle('is-visible', visible);
      }

      if (hintRef.current) {
        hintRef.current.classList.toggle('is-hidden', progress > 0.05);
      }

      if (debugRef.current) {
        const idx = Math.min(
          totalFrames - 1,
          Math.max(0, Math.floor(progress * (totalFrames - 1)))
        );
        debugRef.current.textContent =
          `frame ${idx + 1}/${totalFrames} · progress ${(progress * 100).toFixed(1)}% · scrollY ${Math.round(window.scrollY)} / max ${Math.round(max)} · bodyH ${Math.round(bodyHeight)}`;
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    tickingRef.current = true;
    requestAnimationFrame(() => {
      tickingRef.current = false;
      window.dispatchEvent(new Event('scroll'));
    });
  }, [isReady]);

  return (
    <>
      <LoadingScreen percent={loadedPercent} isReady={isReady} />

      <div ref={scrollBodyRef} className="scroll-body" style={{ height: scrollHeight }}>
        <div className="sticky-stage">
          <canvas ref={canvasRef} className="frame-canvas" />

          <div ref={overlayRef} className="black-overlay" />

          <div className="letterbox letterbox-top" />
          <div className="letterbox letterbox-bottom" />

          <div ref={textRef} className="display-text">
            {displayText}
          </div>

          <div ref={hintRef} className="scroll-hint">
            <span className="scroll-hint-label">SCROLL</span>
            <span className="scroll-hint-arrow" aria-hidden="true">↓</span>
          </div>

          <div ref={debugRef} className="debug-overlay">debug…</div>
        </div>
      </div>
    </>
  );
}
