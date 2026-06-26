import { useEffect, useRef } from 'react';
import styles from '../styles/BoldStatement.module.css';

import img1 from '../assets/project-vergnano.jpg';
import img2 from '../assets/project-kff.jpg';
import img3 from '../assets/project-ligier-campaign.jpg';
import img4 from '../assets/project-torino-fc.jpg';
import img5 from '../assets/project-ligier-lovemi.jpg';

const ALL_IMGS = [img1, img2, img3, img4, img5];

// 4 columns of cascading images — different speeds/directions (8 images per column, perf optimized)
const COLUMNS = [
  { speed: 0.3, direction: 1, images: [img1, img2, img3, img4, img5, img1, img2, img3] },
  { speed: -0.5, direction: -1, images: [img3, img5, img1, img4, img2, img5, img3, img1] },
  { speed: 0.45, direction: 1, images: [img2, img4, img5, img1, img3, img4, img2, img5] },
  { speed: -0.35, direction: -1, images: [img5, img1, img3, img2, img4, img1, img5, img3] },
];

const WORDS = ['BOLD', 'WITH', 'PURPOSE'];

export default function BoldStatement() {
  const sectionRef = useRef(null);
  const wordRefs = useRef([]);
  const colRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let raf;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        const sectionH = rect.height;

        // Progress: 0 when section top enters viewport bottom, 1 when section bottom leaves viewport top
        const travel = sectionH - vh; // range of sticky scroll
        const scrolled = -rect.top; // how much scrolled past section top
        const progress = Math.max(0, Math.min(1, scrolled / travel));

        // Words: peak at 1/6, 3/6, 5/6 of progress with overlapping visibility (crossfade)
        const N = WORDS.length;
        const WIDTH = 0.26; // wider than 1/(2N) = 0.166 → creates overlap between words
        const PLATEAU = 0.45; // % of WIDTH at full opacity on each side of peak
        wordRefs.current.forEach((el, i) => {
          if (!el) return;
          const peak = (2 * i + 1) / (2 * N); // 0.166, 0.5, 0.833
          const dist = Math.abs(progress - peak); // distance from peak
          const t = dist / WIDTH; // normalized: 0 at peak, 1 at edges

          let opacity;
          if (t < PLATEAU) opacity = 1;
          else if (t < 1) opacity = (1 - t) / (1 - PLATEAU);
          else opacity = 0;
          opacity = Math.max(0, Math.min(1, opacity));

          // Scale: 0.92 at edges → 1 at peak
          const scale = 0.92 + opacity * 0.08;

          // TranslateY slide scaled with viewport height (smaller on mobile)
          const signedDist = progress - peak;
          const tY = -signedDist * vh * 0.6;

          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate(-50%, -50%) translateY(${tY}px) scale(${scale})`;
        });

        // Image columns parallax — each column shifts by speed * scroll amount
        const scrollAmount = scrolled;
        colRefs.current.forEach((el, i) => {
          if (!el) return;
          const cfg = COLUMNS[i];
          const offset = scrollAmount * cfg.speed;
          el.style.transform = `translateY(${offset}px)`;
        });
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <section className={styles.section} ref={sectionRef}>
        <div className={styles.sticky}>
          {/* Image cascade columns */}
          <div className={styles.columns}>
            {COLUMNS.map((col, i) => (
              <div
                key={i}
                className={`${styles.column} ${styles[`col${i + 1}`]}`}
                ref={(el) => (colRefs.current[i] = el)}
              >
                {col.images.map((src, j) => (
                  <div key={j} className={styles.imgWrap}>
                    <img src={src} alt="" className={styles.img} loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Dark overlay for text readability */}
          <div className={styles.overlay} />

          {/* Giant word, one at a time */}
          <div className={styles.wordStage}>
            {WORDS.map((word, i) => (
              <h2
                key={word}
                className={`${styles.word} ${i === 2 ? styles.wordAccent : ''}`}
                ref={(el) => (wordRefs.current[i] = el)}
              >
                {word}
              </h2>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
