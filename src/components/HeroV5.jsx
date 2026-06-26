import { useEffect, useRef, useContext } from 'react';
import { ModalContext } from '../App';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/HeroV5.module.css';

import logoVergnano from '../assets/clients/vergnano.webp';
import logoTorinoFC from '../assets/clients/torino-fc.png';
import logoKappa from '../assets/clients/kappa.png';
import logoLigier from '../assets/clients/ligier.avif';
import logoLindt from '../assets/clients/lindt.webp';
import logoStellantis from '../assets/clients/stellantis.avif';
import logoIqos from '../assets/clients/iqos.webp';
import logoPepsi from '../assets/clients/pepsi.png';

const LOGOS = [logoVergnano, logoTorinoFC, logoKappa, logoLigier, logoLindt, logoStellantis, logoIqos, logoPepsi];

export default function HeroV5() {
  const openModal = useContext(ModalContext);
  const contentRef = useRef(null);
  const btnRef = useMagnetic({ strength: 0.25 });

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const children = el.querySelectorAll('[data-reveal]');
    children.forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(60px)';
      child.style.transition = `opacity 1.2s ${ease} ${0.4 + i * 0.15}s, transform 1.2s ${ease} ${0.4 + i * 0.15}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        });
      });
    });
  }, []);

  return (
    <section className={styles.hero}>
      {/* Background grid pattern */}
      <div className={styles.gridPattern} />

      {/* Top numero indice */}
      <div className={styles.topMeta}>
        <div className={styles.topMetaInner}>
          <span className={styles.indexNum}>01 / 24</span>
          <span className={styles.indexLabel}>STUDIO INDEX</span>
        </div>
      </div>

      <div className={styles.inner} ref={contentRef}>
        {/* Eyebrow label */}
        <div className={styles.eyebrow} data-reveal>
          <span className={styles.eyebrowLine} />
          <span>REACTIVEDOTS — EST 2017</span>
        </div>

        {/* Massive type */}
        <h1 className={styles.headline} data-reveal>
          <span className={styles.line}>WE MAKE</span>
          <span className={styles.line}>
            BIG <em className={styles.headlineItalic}>ideas</em>
          </span>
          <span className={styles.line}>
            <span className={styles.headlineYellow}>REAL.</span>
          </span>
        </h1>

        {/* Bottom row asimmetrica */}
        <div className={styles.bottomRow} data-reveal>
          <div className={styles.bottomLeft}>
            <p className={styles.statement}>
              Casa di produzione full-service. Da concept a delivery, con un solo interlocutore.
            </p>
            <div className={styles.ctas}>
              <button className="btn btn-primary" onClick={openModal} ref={btnRef}>
                Start a project →
              </button>
              <a href="#works" className={styles.linkArrow}>
                Vedi i lavori
                <span className={styles.arrow}>→</span>
              </a>
            </div>
          </div>

          <div className={styles.bottomRight}>
            <div className={styles.numColumn}>
              <span className={styles.numValue}>200<sup>+</sup></span>
              <span className={styles.numLabel}>Progetti</span>
            </div>
            <div className={styles.numColumn}>
              <span className={styles.numValue}>50<sup>+</sup></span>
              <span className={styles.numLabel}>Brand</span>
            </div>
            <div className={styles.numColumn}>
              <span className={styles.numValue}>8</span>
              <span className={styles.numLabel}>Anni</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom logo strip */}
      <div className={styles.logoStrip}>
        {LOGOS.map((logo, i) => (
          <img key={i} src={logo} alt="" className={styles.logoImg} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
