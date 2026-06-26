import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/RelatedProjectsSlider.module.css';

const GAP = 16;
const TRANSITION_MS = 900;
const REPEAT = 3;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function computeDims() {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  // Active card = 16:9. Height scales with viewport.
  // Target a maximum where active width ≈ 55% of viewport (so 2 side cards + gaps fit nicely).
  const maxH = vw >= 1600 ? 520 : vw >= 1200 ? 480 : 420;
  // Derive from width-based constraint: active width can't exceed vw * 0.6
  const widthCapH = Math.round((vw * 0.6) * 9 / 16);
  const activeH = Math.max(200, Math.min(maxH, widthCapH));
  const activeW = Math.round(activeH * 16 / 9);
  const sideW = Math.round(activeH * 9 / 16); // 9:16 vertical
  return { h: activeH, activeW, sideW };
}

export default function RelatedProjectsSlider({ projects, align = 'center', title }) {
  const navigate = useNavigate();
  const items = projects || [];
  const isLeft = align === 'left';
  const showHeader = isLeft && !!title;

  const [dims, setDims] = useState(computeDims);
  useEffect(() => {
    const onResize = () => setDims(computeDims());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const tripled = useMemo(() => {
    if (!items.length) return [];
    const arr = [];
    for (let r = 0; r < REPEAT; r++) {
      items.forEach((it, i) => arr.push({ ...it, _k: `${r}-${i}` }));
    }
    return arr;
  }, [items]);

  const [virtualIdx, setVirtualIdx] = useState(items.length);
  const [animEnabled, setAnimEnabled] = useState(true);

  // reset index when the projects list changes (service change)
  useEffect(() => {
    setVirtualIdx(items.length);
  }, [items.length, projects?.[0]?.slug]);

  const realActive = items.length
    ? ((virtualIdx % items.length) + items.length) % items.length
    : 0;

  // Silent loop at edges of the central block
  useEffect(() => {
    if (!items.length) return;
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

  const next = useCallback(() => setVirtualIdx((v) => v + 1), []);
  const prev = useCallback(() => setVirtualIdx((v) => v - 1), []);
  const goToDot = (dotIdx) => {
    const delta = dotIdx - realActive;
    setVirtualIdx((v) => v + delta);
  };

  // keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next]);

  if (!items.length) return null;

  // Track translation:
  // - 'center' mode: translate so active card's center aligns with stage center (left: 50%)
  // - 'left'   mode: translate so active card's left edge aligns with body content's left (left: anchor)
  const leftOfActive = virtualIdx * (dims.sideW + GAP);
  const centerOfActive = leftOfActive + dims.activeW / 2;
  const translatePx = isLeft ? leftOfActive : centerOfActive;

  const trackTransition = animEnabled
    ? `transform ${TRANSITION_MS}ms ${EASE}`
    : 'none';
  const cardTransition = animEnabled
    ? `width ${TRANSITION_MS}ms ${EASE}, opacity ${TRANSITION_MS}ms ${EASE}`
    : 'none';

  return (
    <div className={`${styles.wrap} ${isLeft ? styles.wrapLeft : ''}`} data-reveal="fade">
      {showHeader && (
        <div className={styles.headerLeft}>
          <h3 className={styles.headerTitle}>{title}</h3>
          <div className={styles.headerControls}>
            <span className={styles.headerCounter}>
              <span className={styles.headerCounterCur}>{String(realActive + 1).padStart(2, '0')}</span>
              <span className={styles.headerCounterSep}>/</span>
              <span className={styles.headerCounterTot}>{String(items.length).padStart(2, '0')}</span>
            </span>
            <button type="button" className={styles.headerArrow} onClick={prev} aria-label="Precedente">←</button>
            <button type="button" className={styles.headerArrow} onClick={next} aria-label="Successivo">→</button>
          </div>
        </div>
      )}
      <div className={styles.stageBleed}>
        <div className={styles.stage} style={{ height: `${dims.h}px` }}>
          {!isLeft && <div className={`${styles.fade} ${styles.fadeLeft}`} aria-hidden="true" />}
          <div className={`${styles.fade} ${styles.fadeRight}`} aria-hidden="true" />

          <div
            className={styles.track}
            style={{
              transform: `translateX(-${translatePx}px)`,
              transition: trackTransition,
              left: isLeft ? '0' : '50%',
            }}
          >
          {tripled.map((card, idx) => {
            const isActive = idx === virtualIdx;
            const dist = Math.abs(idx - virtualIdx);
            let opacity = 1;
            if (dist === 1) opacity = 0.75;
            else if (dist === 2) opacity = 0.35;
            else if (dist >= 3) opacity = 0;

            return (
              <div
                key={card._k}
                className={`${styles.card} ${isActive ? styles.cardActive : styles.cardSide}`}
                style={{
                  width: `${isActive ? dims.activeW : dims.sideW}px`,
                  height: '100%',
                  opacity,
                  transition: cardTransition,
                  pointerEvents: opacity > 0.3 ? 'auto' : 'none',
                }}
                onClick={() => {
                  if (isActive) navigate(`/progetti/${card.slug}`);
                  else setVirtualIdx(idx);
                }}
              >
                <img src={card.image} alt={card.title} className={styles.img} />
                <div className={styles.overlay} />
                <div className={styles.content}>
                  <span className={styles.tag}>{card.tag}</span>
                  {isActive ? (
                    <>
                      <h3 className={styles.titleActive}>
                        {card.shortTitle[0]} {card.shortTitle[1]}
                      </h3>
                      <span className={styles.cta}>Vedi progetto →</span>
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
      </div>

      {!showHeader && (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={prev} aria-label="Precedente">←</button>
          <div className={styles.dots}>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${i === realActive ? styles.dotActive : ''}`}
                onClick={() => goToDot(i)}
                aria-label={`Vai al progetto ${i + 1}`}
              />
            ))}
          </div>
          <button type="button" className={styles.arrow} onClick={next} aria-label="Successivo">→</button>
        </div>
      )}
    </div>
  );
}
