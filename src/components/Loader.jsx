import React, { useEffect, useState } from 'react';
import '../styles/index.css';

const TOTAL_FRAMES = 240;

const Loader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const images = [];

    const preloadImages = async () => {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameIndex}.webp`;
        images.push(img);

        img.onload = () => {
          loadedCount++;
          const percentage = Math.round((loadedCount / TOTAL_FRAMES) * 100);
          setProgress(percentage);

          if (loadedCount === TOTAL_FRAMES) {
            // Add a small delay for a premium feel
            setTimeout(() => {
              onLoaded(images);
            }, 800);
          }
        };

        img.onerror = () => {
          console.error(`Failed to load frame ${i}`);
          // Still count it as loaded to avoid hanging
          loadedCount++;
          const percentage = Math.round((loadedCount / TOTAL_FRAMES) * 100);
          setProgress(percentage);
          if (loadedCount === TOTAL_FRAMES) {
            setTimeout(() => {
              onLoaded(images);
            }, 800);
          }
        };

        // We aren't storing the img objects in state to avoid memory overhead in React state, 
        // but browser cache will handle the serving.
        // However, for canvas performance, keeping references might be good.
        // For now, let's rely on browser cache as it's simpler and heavy images might bloat memory if strictly held in a large array in JS heap if not careful.
        // Actually, for canvas mapped to scroll, we NEED them fast.
        // Let's rely on the browser having cached them after this load loop.
      }
    };

    preloadImages();
  }, [onLoaded]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      backgroundColor: 'var(--bg-dark)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
      color: 'var(--accent-gold)',
      transition: 'opacity 0.8s ease-out',
    }}>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '2rem',
        marginBottom: '1rem',
        letterSpacing: '0.05em'
      }}>
        MAISON DE LUXE
      </div>
      <div style={{
        width: '200px',
        height: '2px',
        background: '#333',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: '100%',
          width: '100%',
          background: 'var(--accent-gold)',
          transform: `scaleX(${progress / 100})`,
          transformOrigin: 'left',
          transition: 'transform 0.1s linear'
        }} />
      </div>
      <div style={{
        marginTop: '1rem',
        fontFamily: 'var(--font-body)',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        {progress}%
      </div>
    </div>
  );
};

export default Loader;
