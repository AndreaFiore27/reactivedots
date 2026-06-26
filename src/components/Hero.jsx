import { useEffect, useRef, useContext } from 'react';
import { ModalContext } from '../App';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/Hero.module.css';

// Client logos
import logoVergnano from '../assets/clients/vergnano.webp';
import logoTorinoFC from '../assets/clients/torino-fc.png';
import logoKappa from '../assets/clients/kappa.png';
import logoLigier from '../assets/clients/ligier.avif';
import logoRedbull from '../assets/clients/redbull.avif';
import logoPepsi from '../assets/clients/pepsi.png';
import logoLindt from '../assets/clients/lindt.webp';
import logoStellantis from '../assets/clients/stellantis.avif';
import logoPeroni from '../assets/clients/peroni.png';
import logoIqos from '../assets/clients/iqos.webp';
import logoFutur from '../assets/clients/futurfestival.png';
import logoKozel from '../assets/clients/kozel.png';

const LOGOS = [
  logoVergnano, logoTorinoFC, logoKappa, logoLigier, logoRedbull, logoPepsi,
  logoLindt, logoStellantis, logoPeroni, logoIqos, logoFutur, logoKozel,
];

export default function Hero() {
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
      <div className={styles.videoBg}>
        <iframe
          src="https://www.youtube.com/embed/phufmGhYjWY?autoplay=1&mute=1&loop=1&playlist=phufmGhYjWY&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1"
          title="REACTIVEDOTS Showreel"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className={styles.videoIframe}
        />
      </div>
      <div className={styles.videoOverlay} />

      <div className={styles.content} ref={contentRef}>
        <p className={styles.overline} data-reveal>
          <span className={styles.recDot} />
          The Making Studio — from concept to content
        </p>

        <h1 className={styles.title} data-reveal>
          WHERE
          <br />
          IDEAS <span className={styles.titleAccent}>GET</span>
          <br />
          PRODUCED
        </h1>

        <div className={styles.ctas} data-reveal>
          <button className="btn btn-primary" onClick={openModal} ref={btnRef}>
            Start a project →
          </button>
        </div>
      </div>

      {/* Client logos strip */}
      <div className={styles.logoStrip}>
        <div className={styles.logoTrack}>
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <img key={i} src={logo} alt="" className={styles.logoImg} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}
