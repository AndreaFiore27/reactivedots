import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import PROJECTS from '../data/projects';
import styles from '../styles/PortfolioSlider.module.css';

const STAGE_HEIGHT = 460;
const ACTIVE_W = Math.round(STAGE_HEIGHT * (16 / 9)); // 818
const SIDE_W = Math.round(STAGE_HEIGHT * (9 / 16));   // 259
const GAP = 16;
const TRANSITION_MS = 900;
const AUTOPLAY_MS = 5000;
const REPEAT = 3; // triplico l'array per loop infinito

export default function PortfolioSlider() {
  const headerRef = useScrollReveal();
  const headingRef = useSplitText({ delay: 25 });
  const navigate = useNavigate();
  const items = PROJECTS.slice(0, 6);

  // Array triplicato per loop infinito
  const tripled = useMemo(() => {
    const arr = [];
    for (let r = 0; r < REPEAT; r++) {
      items.forEach((it, i) => arr.push({ ...it, _key: `${r}-${i}` }));
    }
    return arr;
  }, [items.length]);

  // Indice virtuale nell'array triplicato — parte dal blocco centrale
  const [virtualIdx, setVirtualIdx] = useState(items.length);
  const [animEnabled, setAnimEnabled] = useState(true);
  const [paused, setPaused] = useState(false);

  const realActive = ((virtualIdx % items.length) + items.length) % items.length;

  // Loop silenzioso quando arriviamo ai bordi del blocco centrale
  useEffect(() => {
    if (virtualIdx >= 2 * items.length) {
      const t = setTimeout(() => {
        setAnimEnabled(false);
        setVirtualIdx((v) => v - items.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setAnimEnabled(true));
        });
      }, TRANSITION_MS + 30);
      return () => clearTimeout(t);
    }
    if (virtualIdx < items.length) {
      const t = setTimeout(() => {
        setAnimEnabled(false);
        setVirtualIdx((v) => v + items.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setAnimEnabled(true));
        });
      }, TRANSITION_MS + 30);
      return () => clearTimeout(t);
    }
  }, [virtualIdx, items.length]);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setVirtualIdx((v) => v + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  const next = useCallback(() => setVirtualIdx((v) => v + 1), []);
  const prev = useCallback(() => setVirtualIdx((v) => v - 1), []);

  const goToDot = (dotIdx) => {
    const delta = dotIdx - realActive;
    setVirtualIdx((v) => v + delta);
  };

  // Calcolo posizione della track
  // Centro della card attiva (in pixel rispetto all'inizio della track)
  const centerOfActive =
    virtualIdx * (SIDE_W + GAP) + ACTIVE_W / 2;

  const trackTransition = animEnabled
    ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
    : 'none';
  const cardTransition = animEnabled
    ? `width ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
    : 'none';

  return (
    <section id="works-slider" className={styles.section}>
      <div className={styles.headerWrap}>
        <div className={styles.header} ref={headerRef}>
          <p className={styles.tag} data-reveal="fade">PORTFOLIO — VARIANTE B</p>
          <h2 className={styles.heading} ref={headingRef}>
            SELECTED WORK
          </h2>
        </div>
      </div>

      <div
        className={styles.stage}
        style={{ height: `${STAGE_HEIGHT}px` }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={`${styles.fade} ${styles.fadeLeft}`} aria-hidden="true" />
        <div className={`${styles.fade} ${styles.fadeRight}`} aria-hidden="true" />

        <div
          className={styles.track}
          style={{
            transform: `translateX(calc(50vw - ${centerOfActive}px))`,
            transition: trackTransition,
          }}
        >
          {tripled.map((card, idx) => {
            const isActive = idx === virtualIdx;
            // Distanza assoluta dall'attivo (per opacity fade)
            const dist = Math.abs(idx - virtualIdx);
            let opacity = 1;
            if (dist === 1) opacity = 0.75;
            else if (dist === 2) opacity = 0.4;
            else if (dist >= 3) opacity = 0;

            return (
              <div
                key={card._key}
                className={`${styles.card} ${isActive ? styles.cardActive : styles.cardSide}`}
                style={{
                  width: `${isActive ? ACTIVE_W : SIDE_W}px`,
                  height: '100%',
                  opacity,
                  transition: cardTransition,
                  pointerEvents: opacity > 0.3 ? 'auto' : 'none',
                }}
                onClick={() => {
                  if (!isActive) setVirtualIdx(idx);
                }}
              >
                <img src={card.image} alt={card.title} className={styles.img} />
                <div className={styles.overlay} />
                <div className={styles.content}>
                  <span className={styles.tagInner}>{card.tag}</span>
                  {isActive ? (
                    <>
                      <h3 className={styles.titleActive}>
                        {card.shortTitle[0]} {card.shortTitle[1]}
                      </h3>
                      <button
                        className={styles.cta}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/progetti/${card.slug}`);
                        }}
                      >
                        Vedi progetto →
                      </button>
                    </>
                  ) : (
                    <h4 className={styles.titleSide}>
                      {card.shortTitle[0]}
                      <br />
                      {card.shortTitle[1]}
                    </h4>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controlsWrap}>
        <div className={styles.controls}>
          <button className={styles.arrow} onClick={prev} aria-label="Precedente">←</button>

          <div className={styles.dots}>
            {items.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === realActive ? styles.dotActive : ''}`}
                onClick={() => goToDot(i)}
                aria-label={`Vai al progetto ${i + 1}`}
              />
            ))}
          </div>

          <button className={styles.arrow} onClick={next} aria-label="Successivo">→</button>
        </div>
      </div>
    </section>
  );
}
