import { Fragment, useContext, useEffect, useRef, useState } from 'react';
import lottie from 'lottie-web';
import { ModalContext } from '../App';
import styles from '../styles/HeroComingSoon.module.css';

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

// Logo + tagline Lottie, served from /public so its weight stays out of the JS
// bundle and only downloads on this route.
const LOGO_LOTTIE = '/reactiveDots_logo_tagline.json';

const SHOWREEL =
  'https://www.youtube.com/embed/phufmGhYjWY?autoplay=1&mute=1&loop=1&playlist=phufmGhYjWY&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&iv_load_policy=3&fs=0';

// Client logos for the trust marquee (same set as the home hero).
const TRUST_LOGOS = [
  logoVergnano, logoTorinoFC, logoKappa, logoLigier, logoRedbull, logoPepsi,
  logoLindt, logoStellantis, logoIqos, logoFutur, logoPeroni, logoKozel,
];

// Launch — September 2026.
const LAUNCH = new Date('2026-09-01T00:00:00');

function useCountdown(target) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export default function HeroComingSoon({ gated = false }) {
  const openModal = useContext(ModalContext);
  const { d, h, m, s } = useCountdown(LAUNCH);

  // When gated (preceded by the eye intro), the content stays hidden and the
  // cascade only fires on the intro:done event. Without an intro, show at once.
  const [revealed, setRevealed] = useState(!gated);
  useEffect(() => {
    if (!gated) return;
    const onDone = () => setRevealed(true);
    window.addEventListener('intro:done', onDone);
    const safety = setTimeout(() => setRevealed(true), 8000);
    return () => {
      window.removeEventListener('intro:done', onDone);
      clearTimeout(safety);
    };
  }, [gated]);

  // Logo Lottie: built once (paused), then played in sync with the staggered
  // entrance so the wordmark draws on as it slides into view.
  const logoRef = useRef(null);
  const logoAnimRef = useRef(null);
  useEffect(() => {
    if (!logoRef.current) return;
    const anim = lottie.loadAnimation({
      container: logoRef.current,
      renderer: 'canvas',
      loop: false,
      autoplay: false,
      path: LOGO_LOTTIE,
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet', clearCanvas: true },
    });
    logoAnimRef.current = anim;
    return () => {
      anim.destroy();
      logoAnimRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!revealed || !logoAnimRef.current) return;
    // Match the `.logo` entrance delay (~0.2s) in HeroComingSoon.module.css.
    const id = setTimeout(() => logoAnimRef.current?.goToAndPlay(0, true), 200);
    return () => clearTimeout(id);
  }, [revealed]);

  const units = [
    { key: 'd', label: 'Giorni', value: d },
    { key: 'h', label: 'Ore', value: h },
    { key: 'm', label: 'Min', value: m },
    { key: 's', label: 'Sec', value: s },
  ];

  return (
    <section className={`${styles.hero} ${revealed ? styles.revealed : ''}`}>
      {/* Video background + scrims, masked to fade out toward the bottom so the
          reactive-dots backdrop shows through (same treatment as the home hero). */}
      <div className={styles.fadeWrap}>
        <div className={styles.videoBg}>
          <iframe
            src={SHOWREEL}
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

      <div className={styles.center}>
        <p className={styles.overline}>
          <span className={styles.recDot} aria-hidden="true" />
          REC — Coming soon · Settembre 2026
        </p>

        <div
          ref={logoRef}
          className={styles.logo}
          role="img"
          aria-label="REACTIVEDOTS"
        />

        <div className={styles.countdown} role="timer" aria-label="Countdown al lancio">
          {units.map((u, i) => (
            <Fragment key={u.key}>
              {i > 0 && <span className={styles.sep} aria-hidden="true" />}
              <div className={`${styles.unit} ${u.key === 's' ? styles.live : ''}`}>
                <span className={styles.num}>
                  {String(u.value).padStart(2, '0')}
                </span>
                <span className={styles.unitLabel}>{u.label}</span>
              </div>
            </Fragment>
          ))}
        </div>

        <div className={styles.ctas}>
          <button className="btn btn-primary" onClick={openModal}>
            Parliamone ora →
          </button>
        </div>
      </div>

      {/* Trust strip — client logos over the faded-into-dots bottom band */}
      <div className={styles.bottomBar}>
        <p className={styles.trustLabel}>HANNO SCELTO DI LAVORARE CON NOI</p>
        <div className={styles.trustMarquee}>
          <div className={styles.trustTrack}>
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt=""
                className={styles.trustLogo}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
