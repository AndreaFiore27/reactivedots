import { useEffect, useRef } from 'react';
import styles from '../styles/HalftoneBackground.module.css';

export default function HalftoneBackground() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resize();
    window.addEventListener('resize', resize);

    const cols = 32;
    const rows = 20;

    const draw = (time) => {
      const w = canvas.width;
      const h = canvas.height;
      const cellW = w / cols;
      const cellH = h / rows;
      const cx = w / 2;
      const cy = h / 2;
      const maxDist = Math.sqrt(cx * cx + cy * cy);
      const t = time * 0.001;

      ctx.clearRect(0, 0, w, h);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * cellW + cellW / 2;
          const y = row * cellH + cellH / 2;

          // Distance from center
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const normalizedDist = dist / maxDist;

          // Halftone: bigger in center, smaller at edges
          const baseSize = (1 - normalizedDist * 0.85) * Math.min(cellW, cellH) * 0.35;

          // Breathing animation — wave from center outward
          const wave = Math.sin(t * 0.8 - normalizedDist * 4) * 0.3 + 0.7;
          const size = Math.max(0.5, baseSize * wave);

          // Opacity: stronger in center, fading at edges
          const opacity = (1 - normalizedDist * 0.9) * 0.045 * wave;

          if (opacity > 0.005 && size > 0.5) {
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 214, 10, ${opacity})`;
            ctx.fill();
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}
