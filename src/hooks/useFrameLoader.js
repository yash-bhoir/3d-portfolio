import { useEffect, useRef, useState } from 'react';

const pad4 = (n) => String(n).padStart(4, '0');

export default function useFrameLoader(totalFrames, framePrefix, frameExt = '.jpg') {
  const imagesRef = useRef([]);
  const [loadedPercent, setLoadedPercent] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const images = new Array(totalFrames);
    imagesRef.current = images;

    const onOne = () => {
      loadedCount += 1;
      if (cancelled) return;
      const pct = Math.round((loadedCount / totalFrames) * 100);
      setLoadedPercent(pct);
      if (loadedCount === totalFrames) {
        setIsReady(true);
      }
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = `${framePrefix}${pad4(i + 1)}${frameExt}`;
      img.onload = onOne;
      img.onerror = onOne;
      images[i] = img;
    }

    return () => {
      cancelled = true;
    };
  }, [totalFrames, framePrefix, frameExt]);

  return { images: imagesRef, loadedPercent, isReady };
}
