import { useEffect, useRef, useContext } from 'react';
import { ModalContext } from '../App';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/HeroV1.module.css';

import logoVergnano from '../assets/clients/vergnano.webp';
import logoTorinoFC from '../assets/clients/torino-fc.png';
import logoKappa from '../assets/clients/kappa.png';
import logoLigier from '../assets/clients/ligier.avif';
import logoRedbull from '../assets/clients/redbull.avif';
import logoLindt from '../assets/clients/lindt.webp';

const LOGOS = [logoVergnano, logoTorinoFC, logoKappa, logoLigier, logoRedbull, logoLindt];

export default function HeroV1() {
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
      child.style.transform = 'translateY(50px)';
      child.style.transition = `opacity 1s ${ease} ${0.4 + i * 0.18}s, transform 1s ${ease} ${0.4 + i * 0.18}s`;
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
      <div className={styles.grid}>
        {/* Left content */}
        <div className={styles.left} ref={contentRef}>
          <p className={styles.overline} data-reveal>
            <span className={styles.recDot} />
            REACTIVEDOTS — THE MAKING STUDIO
          </p>

          <h1 className={styles.title} data-reveal>
            Where ideas
            <br />
            <span className={styles.titleAccent}>get produced.</span>
          </h1>

          <p className={styles.tagline} data-reveal>
            Casa di produzione full-service. Trasformiamo brief in spot, brand film, content e campagne integrate end-to-end.
          </p>

          <div className={styles.ctas} data-reveal>
            <button className="btn btn-primary" onClick={openModal} ref={btnRef}>
              Start a project →
            </button>
            <a href="#works" className="btn btn-secondary">
              Vedi i lavori →
            </a>
          </div>

          <div className={styles.meta} data-reveal>
            <div className={styles.metaItem}>
              <span className={styles.metaValue}>200+</span>
              <span className={styles.metaLabel}>Progetti</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaValue}>50+</span>
              <span className={styles.metaLabel}>Brand</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaValue}>8</span>
              <span className={styles.metaLabel}>Anni</span>
            </div>
          </div>
        </div>

        {/* Right video */}
        <div className={styles.right}>
          <div className={styles.videoWrap}>
            <iframe
              src="https://www.youtube.com/embed/phufmGhYjWY?autoplay=1&mute=1&loop=1&playlist=phufmGhYjWY&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1"
              title="REACTIVEDOTS Showreel"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className={styles.videoFrame}
            />
            <div className={styles.videoOverlay} />
            <div className={styles.videoLabel}>
              <span className={styles.videoLabelDot} />
              SHOWREEL 2025
            </div>
          </div>
        </div>
      </div>

      {/* Logo strip footer */}
      <div className={styles.logoStrip}>
        <span className={styles.logoLabel}>TRUSTED BY</span>
        <div className={styles.logoTrack}>
          {LOGOS.map((logo, i) => (
            <img key={i} src={logo} alt="" className={styles.logoImg} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}
