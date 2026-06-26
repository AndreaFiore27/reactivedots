import { useEffect, useRef } from 'react';
import styles from '../styles/DotBackground.module.css';

const VIDEO_SRC = 'https://res.cloudinary.com/dbzzsbthc/video/upload/v1776152724/reactiveDots_texture_COLORE_01_ozfxsf.mp4';

export default function DotBackground() {
  const wrapRef = useRef(null);
  const yellowRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const yellow = yellowRef.current;
    const glow = glowRef.current;
    if (!wrap || !yellow || !glow) return;

    yellow.style.setProperty('--mx', '-9999px');
    yellow.style.setProperty('--my', '-9999px');
    glow.style.setProperty('--mx', '-9999px');
    glow.style.setProperty('--my', '-9999px');

    let raf;
    const handleMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        yellow.style.setProperty('--mx', `${e.clientX}px`);
        yellow.style.setProperty('--my', `${e.clientY}px`);
        glow.style.setProperty('--mx', `${e.clientX}px`);
        glow.style.setProperty('--my', `${e.clientY}px`);
      });
    };

    const handleLeave = () => {
      yellow.style.setProperty('--mx', '-9999px');
      yellow.style.setProperty('--my', '-9999px');
      glow.style.setProperty('--mx', '-9999px');
      glow.style.setProperty('--my', '-9999px');
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={styles.wrap} ref={wrapRef}>
      {/* Base video — gray halftone dots */}
      <video
        className={styles.bgVideo}
        autoPlay muted loop playsInline preload="auto"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Yellow-tinted version, masked by mouse spotlight */}
      <video
        ref={yellowRef}
        className={styles.bgVideoYellow}
        autoPlay muted loop playsInline preload="auto"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Soft yellow glow following mouse */}
      <div ref={glowRef} className={styles.mouseGlow} />
    </div>
  );
}
