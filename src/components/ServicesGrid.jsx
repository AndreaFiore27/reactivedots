import { useState, useEffect } from 'react';
import styles from '../styles/ServicesGrid.module.css';

const INITIAL_VISIBLE_MOBILE = 4;

export default function ServicesGrid({ services, onServiceClick }) {
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const showToggle = isMobile && services.length > INITIAL_VISIBLE_MOBILE;

  return (
    <>
      <div className={styles.grid}>
        {services.map((service, i) => {
          // Su mobile: nascondi le card oltre INITIAL_VISIBLE_MOBILE finché non è expanded
          const hidden = showToggle && !expanded && i >= INITIAL_VISIBLE_MOBILE;
          return (
            <div
              key={service.num}
              className={`${styles.card} ${hidden ? styles.cardHidden : ''}`}
              onClick={() => onServiceClick(service)}
              aria-hidden={hidden ? 'true' : 'false'}
            >
              <div className={styles.cardInner}>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.desc}>{service.desc}</p>
                <span className={styles.link}>
                  SCOPRI DI PIÙ <span className={styles.linkArrow}>→</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {showToggle && (
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
        >
          {expanded
            ? 'Mostra meno'
            : `Vedi tutti i ${services.length} servizi`}
          <span className={styles.toggleArrow}>{expanded ? '↑' : '↓'}</span>
        </button>
      )}
    </>
  );
}
