import { useRef, useContext } from 'react';
import { ModalContext } from '../App';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/HeroV3.module.css';
const LOGO_URL = 'https://cdn.prod.website-files.com/69d65af6d3c51d048e0242b5/69ddf6179b7447c24c5f4224_rd-logo.gif';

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

export default function HeroV3() {
  const openModal = useContext(ModalContext);
  const contentRef = useRef(null);
  const btnRef = useMagnetic({ strength: 0.25 });

  return (
    <section className={styles.hero}>
      <div className={styles.fadeWrap}>
        {/* Video background full bleed */}
        <div className={styles.videoBg}>
          <iframe
            src="https://www.youtube.com/embed/phufmGhYjWY?autoplay=1&mute=1&loop=1&playlist=phufmGhYjWY&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1"
            title="REACTIVEDOTS Showreel"
            allow="autoplay; encrypted-media"
            allowFullScreen
            className={styles.videoFrame}
          />
        </div>

        <div className={styles.overlay} />
        <div className={styles.gradientTop} />
        <div className={styles.gradientBottom} />
        <div className={styles.vignette} />
      </div>

      {/* Center content */}
      <div className={styles.center} ref={contentRef}>
        <p className={styles.overline} data-reveal>REACTIVEDOTS — THE MAKING STUDIO</p>

        <img
          src={LOGO_URL}
          alt="REACTIVEDOTS"
          className={`${styles.title} ${styles.heroLogo}`}
          data-reveal
        />

        <div className={styles.divider} data-reveal>
          <span className={styles.dividerLine} />
          <span className={styles.dividerDot} />
          <span className={styles.dividerLine} />
        </div>

        <p className={styles.tagline} data-reveal>
          Casa di produzione full-service. Spot, brand film, content, eventi.
          <br className={styles.brDesktop} />
          Da concept a delivery, con un solo interlocutore.
        </p>

        <div className={styles.ctas} data-reveal>
          <button className="btn btn-primary" onClick={openModal} ref={btnRef}>
            Start a project →
          </button>
        </div>
      </div>
      {/* /fadeWrap chiuso sopra */}

      {/* Bottom bar — scroll hint + client logo marquee */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomBarInner}>
          <div className={styles.trustLabel}>HANNO SCELTO DI LAVORARE CON NOI</div>
        </div>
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
