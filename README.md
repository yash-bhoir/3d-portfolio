# Cinematic Scroll

An Apple-style scroll-scrubbed cinematic animation in React. A video is converted into a JPG image sequence; as you scroll, the frames are painted onto a canvas, producing a buttery video that's driven by scroll position.

No video element. No animation libraries. Just canvas + scroll.

---

## 1. Install

```bash
npm install
```

## 2. Extract frames from your video

Your source: `C:\Users\yashb\Downloads\kling_20260512_VIDEO_Image1A_ci_108_0-ezgif.com-video-to-webp-converter.webp`

That file is an **animated WebP**, not an MP4. FFmpeg can read it directly, but the cleanest path is to convert it to MP4 first, then extract frames. Both options work — pick one.

### Option A — extract directly from the animated WebP

```bash
ffmpeg -i "C:\Users\yashb\Downloads\kling_20260512_VIDEO_Image1A_ci_108_0-ezgif.com-video-to-webp-converter.webp" -vf fps=30 -q:v 3 public/frames/frame_%04d.jpg
```

### Option B — convert to MP4 first, then extract (recommended)

```bash
ffmpeg -i "C:\Users\yashb\Downloads\kling_20260512_VIDEO_Image1A_ci_108_0-ezgif.com-video-to-webp-converter.webp" -c:v libx264 -pix_fmt yuv420p your-video.mp4

ffmpeg -i your-video.mp4 -vf fps=30 -q:v 3 public/frames/frame_%04d.jpg
```

Frames will be written as `public/frames/frame_0001.jpg`, `frame_0002.jpg`, …

### Tuning the extraction

- `fps=30` — frames per second. Higher = smoother scroll, more files, slower load. 24 or 30 is a good range.
- `-q:v 3` — JPG quality (lower number = higher quality, 2–5 is the sweet spot).
- Need a specific count instead of fps? Use `-vf "select='not(mod(n\,2))'"` style filters or trim length with `-t`.

After extraction, count the files — that's your `totalFrames`.

```powershell
(Get-ChildItem public/frames -Filter frame_*.jpg).Count
```

## 3. Configure

Open `src/App.jsx` and update the props:

```jsx
<CinematicScroll
  totalFrames={300}            // set to the actual frame count
  framePrefix="/frames/frame_"
  frameExt=".jpg"
  displayText="Your Name"       // the mid-scroll title text
  scrollHeight="600vh"          // longer = slower scroll
/>
```

## 4. Run

```bash
npm run dev
```

Vite opens `http://localhost:5173` automatically. The loading screen shows progress until every frame has been decoded, then fades out.

---

## How it works

```
public/
  frames/
    frame_0001.jpg
    frame_0002.jpg
    ...

src/
  components/
    CinematicScroll.jsx   sticky stage + canvas + overlays
    LoadingScreen.jsx     full-screen loader with fade-out
  hooks/
    useFrameLoader.js     preloads every image, reports %
    useScrollProgress.js  rAF-throttled scroll → 0..1
  App.jsx
  index.css
```

- **Scroll mapping** — `useScrollProgress` returns `scrollY / (scrollHeight - innerHeight)` clamped to `[0, 1]`, throttled with `requestAnimationFrame`.
- **Frame draw** — `frameIndex = floor(progress * totalFrames)`. The canvas only redraws when the index changes, with manual `object-fit: cover` math so frames never stretch.
- **DPR-aware canvas** — sized to `window.innerWidth/Height * devicePixelRatio` (capped at 2), so it stays sharp on Retina screens without melting performance.
- **Scroll visuals** — black fade overlay (0–8% in, 88–100% out), 5vh letterbox bars, mid-scroll title (40–75%), and a `SCROLL` hint that fades after 5%.

## Tips for a premium feel

- Render the source video at 60fps and extract at 30fps for cinematic motion.
- Keep each JPG under ~150 KB. ~300 frames at that size loads in a few seconds on broadband.
- If frames feel too fast, increase `scrollHeight` (e.g. `800vh`). If too slow, decrease it.
- For mobile, consider serving a second set of smaller frames; current setup loads one set for all devices.

## Build for production

```bash
npm run build
npm run preview
```

---

Built with React 18 + Vite. No GSAP. No Framer Motion. Just canvas.
