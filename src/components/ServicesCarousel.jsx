import { useState, useEffect, useRef, useCallback } from 'react';
import styles from '../styles/ServicesCarousel.module.css';

import img1 from '../assets/project-vergnano.jpg';
import img2 from '../assets/project-torino-fc.jpg';
import img3 from '../assets/project-kff.jpg';
import img4 from '../assets/project-ligier-campaign.jpg';
import img5 from '../assets/project-ligier-lovemi.jpg';

const SERVICES = [
  { num: '01', title: 'VIDEO PRODUCTION', desc: 'Spot TV, brand film, documentari, social video. Dalla regia alla color grading, ogni frame con intenzione.', img: img1 },
  { num: '02', title: 'BRAND PHOTOGRAPHY', desc: "Campaign, editorial, product, portrait, lifestyle. Immagini ad alta risoluzione.", img: img2 },
  { num: '03', title: 'CREATIVE DIRECTION', desc: "Art direction, concept, storyboard, styling. Ogni scelta creativa ha un perché.", img: img3 },
  { num: '04', title: 'POST PRODUCTION', desc: "Color grading, editing, motion graphics, VFX. La magia prende forma in post.", img: img4 },
  { num: '05', title: 'CONTENT STRATEGY', desc: 'Social media, campagne, copy, piano editoriale. Strategia e contenuti che lavorano insieme.', img: img5 },
];

const INTERVAL = 5000;

export default function ServicesCarousel({ onServiceClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('next'); // 'next' or 'prev'
  const [animState, setAnimState] = useState('visible'); // 'visible', 'exiting', 'entering'
  const [hovered, setHovered] = useState(false);
  const timerRef = useRef(null);
  const pendingIndex = useRef(null);

  const goTo = useCallback((idx) => {
    if (idx === currentIndex || animState !== 'visible') return;
    setDirection(idx > currentIndex ? 'next' : 'prev');
    pendingIndex.current = idx;
    setAnimState('exiting');
  }, [currentIndex, animState]);

  // Handle animation states
  useEffect(() => {
    if (animState === 'exiting') {
      const t = setTimeout(() => {
        setCurrentIndex(pendingIndex.current);
        setAnimState('entering');
      }, 400);
      return () => clearTimeout(t);
    }
    if (animState === 'entering') {
      // Force a reflow then set visible
      const t = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimState('visible');
        });
      });
      return () => cancelAnimationFrame(t);
    }
  }, [animState]);

  // Auto-advance
  useEffect(() => {
    if (hovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      const nextIdx = (currentIndex + 1) % SERVICES.length;
      goTo(nextIdx);
    }, INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hovered, currentIndex, goTo]);

  const current = SERVICES[currentIndex];

  const exitClass =
    direction === 'next' ? styles.slideOutLeft : styles.slideOutRight;
  const enterClass =
    direction === 'next' ? styles.slideInRight : styles.slideInLeft;

  let contentClass = styles.slideVisible;
  if (animState === 'exiting') contentClass = exitClass;
  if (animState === 'entering') contentClass = enterClass;

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Desktop layout */}
      <div className={styles.stage}>
        <div className={`${styles.slideContent} ${contentClass}`}>
          <div className={styles.textHalf}>
            <span className={styles.bigNum}>{current.num}</span>
            <h3 className={styles.title}>{current.title}</h3>
            <p className={styles.desc}>{current.desc}</p>
            <button
              className={styles.cta}
              onClick={() => onServiceClick && onServiceClick(current)}
            >
              SCOPRI DI PI&Ugrave; &rarr;
            </button>
          </div>
          <div className={styles.imageHalf}>
            <img src={current.img} alt={current.title} className={styles.image} />
            <div className={styles.imageGradient} />
          </div>
        </div>
      </div>

      {/* Progress bars */}
      <div className={styles.progressBar}>
        {SERVICES.map((s, idx) => (
          <button
            key={s.num}
            className={`${styles.bar} ${idx === currentIndex ? styles.barActive : ''}`}
            onClick={() => goTo(idx)}
            aria-label={`Go to ${s.title}`}
          />
        ))}
      </div>

      {/* Mobile layout */}
      <div className={styles.mobileStage}>
        <div className={styles.mobileImageWrap}>
          <img src={current.img} alt={current.title} className={styles.mobileImage} />
        </div>
        <div className={styles.mobileText}>
          <span className={styles.mobileBigNum}>{current.num}</span>
          <h3 className={styles.mobileTitle}>{current.title}</h3>
          <p className={styles.mobileDesc}>{current.desc}</p>
          <button
            className={styles.cta}
            onClick={() => onServiceClick && onServiceClick(current)}
          >
            SCOPRI DI PI&Ugrave; &rarr;
          </button>
        </div>
        <div className={styles.mobileProgressBar}>
          {SERVICES.map((s, idx) => (
            <button
              key={s.num}
              className={`${styles.bar} ${idx === currentIndex ? styles.barActive : ''}`}
              onClick={() => goTo(idx)}
              aria-label={`Go to ${s.title}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
