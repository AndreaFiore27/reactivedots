import { useEffect, useRef } from 'react';
import styles from '../styles/CustomCursor.module.css';

const CURSOR_GIF = 'https://cdn.prod.website-files.com/69d65af6d3c51d048e0242b5/69ddfc7ff96d656c04b11f15_rd-dot-animation.gif';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth < 768 || 'ontouchstart' in window) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx, dy = my, rx = mx, ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const loop = () => {
      dx += (mx - dx) * 0.35;
      dy += (my - dy) * 0.35;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dx}px,${dy}px) translate(-50%,-50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const hoverSel = 'a, button, input, select, textarea, label, [data-cursor-hover]';
    const onOver = (e) => {
      if (e.target.closest(hoverSel)) document.body.classList.add('rd-cursor-hover');
    };
    const onOut = (e) => {
      if (e.target.closest(hoverSel)) document.body.classList.remove('rd-cursor-hover');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={styles.ring} />
      <img ref={dotRef} className={styles.dot} src={CURSOR_GIF} alt="" aria-hidden="true" />
    </>
  );
}
