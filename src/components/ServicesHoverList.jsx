import { useState, useRef, useCallback } from 'react';
import styles from '../styles/ServicesHoverList.module.css';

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

export default function ServicesHoverList({ onServiceClick }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleClick = (s) => {
    if (onServiceClick) onServiceClick(s);
  };

  return (
    <div className={styles.wrapper}>
      {SERVICES.map((s, idx) => (
        <div
          key={s.num}
          className={`${styles.row} ${hoveredIdx === idx ? styles.rowActive : ''}`}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          onMouseMove={handleMouseMove}
          onClick={() => handleClick(s)}
        >
          <span className={`${styles.num} ${hoveredIdx === idx ? styles.numActive : ''}`}>
            {s.num}
          </span>
          <div className={styles.center}>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={`${styles.desc} ${hoveredIdx === idx ? styles.descVisible : ''}`}>
              {s.desc}
            </p>
          </div>
          <span className={`${styles.arrow} ${hoveredIdx === idx ? styles.arrowVisible : ''}`}>
            &rarr;
          </span>

          {/* Mobile description always visible */}
          <p className={styles.descMobile}>{s.desc}</p>
        </div>
      ))}

      {/* Floating image that follows mouse */}
      {hoveredIdx !== null && (
        <div
          className={styles.floatingImage}
          style={{
            left: mousePos.x + 20,
            top: mousePos.y - 100,
          }}
          ref={imageRef}
        >
          <img src={IMAGES[hoveredIdx]} alt={SERVICES[hoveredIdx].title} />
        </div>
      )}
    </div>
  );
}
