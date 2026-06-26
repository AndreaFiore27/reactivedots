import { useEffect, useRef, useContext } from 'react';
import { ModalContext } from '../App';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/HeroV2.module.css';

import logoVergnano from '../assets/clients/vergnano.webp';
import logoTorinoFC from '../assets/clients/torino-fc.png';
import logoKappa from '../assets/clients/kappa.png';
import logoLigier from '../assets/clients/ligier.avif';
import logoRedbull from '../assets/clients/redbull.avif';
import logoPepsi from '../assets/clients/pepsi.png';
import logoLindt from '../assets/clients/lindt.webp';
import logoStellantis from '../assets/clients/stellantis.avif';
import logoIqos from '../assets/clients/iqos.webp';
import logoFutur from '../assets/clients/futurfestival.png';
import logoPeroni from '../assets/clients/peroni.png';
import logoKozel from '../assets/clients/kozel.png';

const LOGOS = [logoVergnano, logoTorinoFC, logoKappa, logoLigier, logoRedbull, logoPepsi, logoLindt, logoStellantis, logoIqos, logoFutur, logoPeroni, logoKozel];

export default function HeroV2() {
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
      <div className={styles.glow} />

      <div className={styles.inner} ref={contentRef}>
        <div className={styles.badge} data-reveal>
          <span className={styles.badgeDot} />
          REACTIVEDOTS — THE MAKING STUDIO
        </div>

        <h1 className={styles.title} data-reveal>
          We turn ideas
          <br />
          into <span className={styles.titleAccent}>cinematic content.</span>
        </h1>

        <p className={styles.tagline} data-reveal>
          Casa di produzione full-service per brand e agenzie. Dalla regia al delivery, qualità cinematografica con un solo interlocutore.
        </p>

        <div className={styles.ctas} data-reveal>
          <button className="btn btn-primary" onClick={openModal} ref={btnRef}>
            Start a project →
          </button>
          <a href="#works" className={styles.ctaGhost}>
            Esplora il portfolio →
          </a>
        </div>
      </div>

      <div className={styles.trustWrap}>
        <div className={styles.trustLabel}>Hanno scelto di lavorare con noi</div>
        <div className={styles.trustMarquee}>
          <div className={styles.trustTrack}>
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <img key={i} src={logo} alt="" className={styles.trustLogo} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
