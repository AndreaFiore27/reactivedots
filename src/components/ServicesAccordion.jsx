import { useState } from 'react';
import styles from '../styles/ServicesAccordion.module.css';

import img1 from '../assets/project-vergnano.jpg';
import img2 from '../assets/project-torino-fc.jpg';
import img3 from '../assets/project-kff.jpg';
import img4 from '../assets/project-ligier-campaign.jpg';
import img5 from '../assets/project-ligier-lovemi.jpg';

const SERVICES = [
  { num: '01', title: 'VIDEO PRODUCTION', desc: 'Spot TV, brand film, documentari, social video. Dalla regia alla color grading, ogni frame con intenzione.', img: img1 },
  { num: '02', title: 'BRAND PHOTOGRAPHY', desc: "Campaign, editorial, product, portrait, lifestyle. Immagini ad alta risoluzione che catturano l'essenza del tuo brand.", img: img2 },
  { num: '03', title: 'CREATIVE DIRECTION', desc: "Art direction, concept, storyboard, styling. Ogni scelta creativa ha un perch\u00e9.", img: img3 },
  { num: '04', title: 'POST PRODUCTION', desc: "Color grading, editing, motion graphics, VFX. La magia prende forma in post.", img: img4 },
  { num: '05', title: 'CONTENT STRATEGY', desc: 'Social media, campagne, copy, piano editoriale. Strategia e contenuti che lavorano insieme.', img: img5 },
];

export default function ServicesAccordion({ openService }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(null);

  const handleMobileToggle = (idx) => {
    setMobileOpen(mobileOpen === idx ? null : idx);
  };

  return (
    <>
      {/* Desktop accordion */}
      <div className={styles.desktop}>
        {SERVICES.map((s, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={s.num}
              className={`${styles.column} ${isActive ? styles.columnActive : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => openService && openService(s)}
            >
              <div className={styles.bg} style={{ backgroundImage: `url(${s.img})` }} />
              <div className={styles.overlay} />
              <div className={styles.accentLine} />

              {/* Collapsed content (always visible) */}
              <div className={styles.collapsed}>
                <span className={styles.colNum}>{s.num}</span>
                <span className={styles.colTitle}>{s.title}</span>
              </div>

              {/* Expanded content */}
              <div className={styles.expanded}>
                <span className={styles.expNum}>{s.num}</span>
                <h3 className={styles.expTitle}>{s.title}</h3>
                <p className={styles.expDesc}>{s.desc}</p>
                <span className={styles.expLink}>SCOPRI DI PIU &rarr;</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile accordion */}
      <div className={styles.mobile}>
        {SERVICES.map((s, idx) => {
          const isOpen = mobileOpen === idx;
          return (
            <div key={s.num} className={`${styles.mobileItem} ${isOpen ? styles.mobileItemOpen : ''}`}>
              <button
                className={styles.mobileHeader}
                onClick={() => handleMobileToggle(idx)}
              >
                <span className={styles.mobileNum}>{s.num}</span>
                <span className={styles.mobileTitle}>{s.title}</span>
                <span className={styles.mobileArrow}>{isOpen ? '\u2212' : '+'}</span>
              </button>
              <div className={styles.mobileBody} style={{ maxHeight: isOpen ? '400px' : '0' }}>
                <div className={styles.mobileContent}>
                  <div className={styles.mobileImgWrap}>
                    <img src={s.img} alt={s.title} className={styles.mobileImg} />
                  </div>
                  <p className={styles.mobileDesc}>{s.desc}</p>
                  <button
                    className={styles.mobileLink}
                    onClick={() => openService && openService(s)}
                  >
                    SCOPRI DI PIU &rarr;
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
