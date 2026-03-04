import { useEffect } from 'react';
import { usePlayerStore } from '../store/playerStore';
import { buildCoverArtUrl } from '../api/client';

export const useColorExtract = () => {
  const { currentTrack } = usePlayerStore();

  useEffect(() => {
    if (!currentTrack) return;

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = buildCoverArtUrl(currentTrack.coverArt, 100);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let r = 0, g = 0, b = 0;

      for (let i = 0; i < imageData.length; i += 4) {
        r += imageData[i];
        g += imageData[i + 1];
        b += imageData[i + 2];
      }

      const count = imageData.length / 4;
      r = Math.floor(r / count);
      g = Math.floor(g / count);
      b = Math.floor(b / count);

      // Boost saturation if it's too dull
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const l = (max + min) / 2;
      
      // If it's too dark or too light, adjust
      const color = `rgb(${r}, ${g}, ${b})`;
      const glow = `rgba(${r}, ${g}, ${b}, 0.3)`;

      document.documentElement.style.setProperty('--accent', color);
      document.documentElement.style.setProperty('--accent-glow', glow);
    };
  }, [currentTrack]);
};
