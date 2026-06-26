import { useRef, useState, useEffect } from 'react';
import styles from '../styles/ServicesStacked.module.css';

import img1 from '../assets/project-vergnano.jpg';
import img2 from '../assets/project-torino-fc.jpg';
import img3 from '../assets/project-kff.jpg';
import img4 from '../assets/project-ligier-campaign.jpg';
import img5 from '../assets/project-ligier-lovemi.jpg';

const IMAGES = [img1, img2, img3, img4, img5];

const SERVICES = [
  { num: '01', title: 'VIDEO PRODUCTION', desc: 'Spot TV, brand film, documentari, social video. Dalla regia alla color grading, ogni frame con intenzione.' },
  { num: '02', title: 'BRAND PHOTOGRAPHY', desc: "Campaign, editorial, product, portrait, lifestyle. Immagini ad alta risoluzione." },
  { num: '03', title: 'CREATIVE DIRECTION', desc: "Art direction, concept, storyboard, styling. Ogni scelta creativa ha un perch\u00e9." },
  { num: '04', title: 'POST PRODUCTION', desc: "Color grading, editing, motion graphics, VFX. La magia prende forma in post." },
  { num: '05', title: 'CONTENT STRATEGY', desc: 'Social media, campagne, copy, piano editoriale. Strategia e contenuti che lavorano insieme.' },
];

export default function ServicesStacked({ onServiceClick }) {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observers = [];
    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, idx]));
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (s) => {
    if (onServiceClick) onServiceClick(s);
  };

  return (
    <div className={styles.wrapper}>
      {SERVICES.map((s, idx) => (
        <div
          key={s.num}
          ref={(el) => (cardRefs.current[idx] = el)}
          className={`${styles.card} ${visibleCards.has(idx) ? styles.cardVisible : ''} ${hoveredIdx === idx ? styles.cardHovered : ''}`}
          style={{
            top: `${idx * 20}px`,
            zIndex: idx + 1,
          }}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => handleClick(s)}
        >
          {/* Yellow left accent for top stuck card */}
          <div className={styles.accent} />

          <div className={styles.content}>
            <span className={styles.num}>{s.num}</span>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.desc}>{s.desc}</p>
            <span className={styles.cta}>SCOPRI DI PI&Ugrave; &rarr;</span>
          </div>

          <div className={styles.imageWrap}>
            <img src={IMAGES[idx]} alt={s.title} className={styles.image} />
            <div className={styles.imageOverlay} />
          </div>
        </div>
      ))}
    </div>
  );
}
