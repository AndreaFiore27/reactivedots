import { useEffect, useRef } from 'react';
import DotBackground from './DotBackground';
import styles from '../styles/TargetAudience.module.css';

const ECOSYSTEMS = [
  { label: 'BRAND & AZIENDE', angle: 0 },
  { label: 'AGENZIE', angle: 60 },
  { label: 'STARTUP & PMI', angle: 120 },
  { label: 'E-COMMERCE', angle: 180 },
  { label: 'EVENTI & LIVE', angle: 240 },
  { label: 'SPORT', angle: 300 },
];

export default function TargetAudience() {
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const orbit = orbitRef.current;
    const section = sectionRef.current;
    if (!orbit || !section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowH = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const progress = (windowH / 2 - center) / (windowH * 0.8);
      orbit.style.transform = `rotate(${progress * 6}deg)`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 40;

  return (
    <section className={styles.section} ref={sectionRef}>
      <DotBackground />
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.tag}>IL NOSTRO ECOSISTEMA</p>
          <h2 className={styles.heading}>WHERE WE CONNECT<span className={styles.pulseDot}>●</span></h2>
        </div>

        <div className={styles.orbitWrap}>
          <div className={styles.orbit} ref={orbitRef}>
            {/* Dashed orbit ring */}
            <svg className={styles.ring} viewBox="0 0 100 100">
              <circle
                cx="50" cy="50" r={radius}
                fill="none"
                stroke="rgba(255,214,10,0.1)"
                strokeWidth="0.25"
                strokeDasharray="1.2 1.2"
              />
              <circle
                cx="50" cy="50" r={radius * 0.45}
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="0.2"
              />
            </svg>

            {/* Lines */}
            <svg className={styles.lines} viewBox="0 0 100 100">
              {ECOSYSTEMS.map((eco, i) => {
                const rad = (eco.angle * Math.PI) / 180;
                const x = 50 + radius * Math.cos(rad);
                const y = 50 + radius * Math.sin(rad);
                return (
                  <line
                    key={i}
                    x1="50" y1="50" x2={x} y2={y}
                    className={styles.line}
                    style={{ transitionDelay: `${0.3 + i * 0.08}s` }}
                  />
                );
              })}
            </svg>

            {/* Center */}
            <div className={styles.center}>
              <div className={styles.dotOuter}>
                <div className={styles.dotMiddle}>
                  <div className={styles.dot} />
                </div>
              </div>
              <span className={styles.centerLabel}>REACTIVEDOTS</span>
            </div>

            {/* Nodes */}
            {ECOSYSTEMS.map((eco, i) => {
              const rad = (eco.angle * Math.PI) / 180;
              const x = 50 + radius * Math.cos(rad);
              const y = 50 + radius * Math.sin(rad);

              // Position label outside the orbit
              const labelRad = (eco.angle * Math.PI) / 180;
              const labelDist = radius + 6;
              const lx = 50 + labelDist * Math.cos(labelRad);
              const ly = 50 + labelDist * Math.sin(labelRad);

              return (
                <div
                  key={i}
                  className={styles.nodeGroup}
                  style={{ transitionDelay: `${0.4 + i * 0.1}s` }}
                >
                  {/* Dot on the ring */}
                  <div
                    className={styles.nodeDot}
                    style={{ left: `${x}%`, top: `${y}%` }}
                  />
                  {/* Label outside */}
                  <div
                    className={styles.nodeLabel}
                    style={{ left: `${lx}%`, top: `${ly}%` }}
                  >
                    {eco.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
