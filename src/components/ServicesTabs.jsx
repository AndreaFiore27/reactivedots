import { useState, useEffect, useRef } from 'react';
import styles from '../styles/ServicesTabs.module.css';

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

export default function ServicesTabs({ onServiceClick }) {
  const [activeTab, setActiveTab] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);
  const timeoutRef = useRef(null);

  const switchTab = (idx) => {
    if (idx === activeTab || animating) return;
    setAnimating(true);
    setVisible(false);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveTab(idx);
      // Small delay before fading in
      requestAnimationFrame(() => {
        setVisible(true);
        setTimeout(() => setAnimating(false), 400);
      });
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const current = SERVICES[activeTab];

  return (
    <div className={styles.wrapper}>
      {/* Desktop tabs */}
      <div className={styles.tabBar}>
        {SERVICES.map((s, idx) => (
          <button
            key={s.num}
            className={`${styles.tab} ${idx === activeTab ? styles.tabActive : ''}`}
            onClick={() => switchTab(idx)}
          >
            <span className={styles.tabNum}>{s.num}</span>
            <span className={styles.tabTitle}>{s.title}</span>
          </button>
        ))}
      </div>

      {/* Desktop content */}
      <div className={styles.content}>
        <div className={`${styles.contentInner} ${visible ? styles.contentVisible : styles.contentHidden}`}>
          <div className={styles.textCol}>
            <span className={styles.watermark}>{current.num}</span>
            <h3 className={styles.serviceTitle}>{current.title}</h3>
            <p className={styles.serviceDesc}>{current.desc}</p>
            <button
              className={styles.cta}
              onClick={() => onServiceClick && onServiceClick(current)}
            >
              SCOPRI DI PI&Ugrave; &rarr;
            </button>
          </div>
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <img src={current.img} alt={current.title} className={styles.image} />
              <div className={styles.imageGradient} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile list */}
      <div className={styles.mobileList}>
        {SERVICES.map((s, idx) => (
          <button
            key={s.num}
            className={`${styles.mobileTab} ${idx === activeTab ? styles.mobileTabActive : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            <span className={styles.mobileTabNum}>{s.num}</span>
            <span className={styles.mobileTabTitle}>{s.title}</span>
          </button>
        ))}
        <div className={styles.mobileContent}>
          <div className={styles.mobileImageWrap}>
            <img src={SERVICES[activeTab].img} alt={SERVICES[activeTab].title} className={styles.mobileImage} />
          </div>
          <div className={styles.mobileText}>
            <h3 className={styles.mobileServiceTitle}>{SERVICES[activeTab].title}</h3>
            <p className={styles.mobileServiceDesc}>{SERVICES[activeTab].desc}</p>
            <button
              className={styles.cta}
              onClick={() => onServiceClick && onServiceClick(SERVICES[activeTab])}
            >
              SCOPRI DI PI&Ugrave; &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
