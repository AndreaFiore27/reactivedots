import { useEffect, useRef, useContext } from 'react';
import { ModalContext } from '../App';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/HeroV4.module.css';

import imgVergnano from '../assets/project-vergnano.jpg';
import imgTorinoFC from '../assets/project-torino-fc.jpg';
import imgKFF from '../assets/project-kff.jpg';
import imgLigierCampaign from '../assets/project-ligier-campaign.jpg';

export default function HeroV4() {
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

    // Floating cards animation on mouse move
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll(`.${styles.floatCard}`);
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      cards.forEach((card, i) => {
        const speed = (i + 1) * 0.4;
        card.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Floating project cards background */}
      <div className={styles.floatLayer}>
        <div className={`${styles.floatCard} ${styles.float1}`}>
          <img src={imgVergnano} alt="" loading="eager" />
        </div>
        <div className={`${styles.floatCard} ${styles.float2}`}>
          <img src={imgTorinoFC} alt="" loading="eager" />
        </div>
        <div className={`${styles.floatCard} ${styles.float3}`}>
          <img src={imgKFF} alt="" loading="eager" />
        </div>
        <div className={`${styles.floatCard} ${styles.float4}`}>
          <img src={imgLigierCampaign} alt="" loading="eager" />
        </div>
      </div>

      <div className={styles.gradientOverlay} />

      {/* Center content */}
      <div className={styles.center} ref={contentRef}>
        <div className={styles.tag} data-reveal>
          <span className={styles.tagDot} />
          THE MAKING STUDIO
        </div>

        <h1 className={styles.title} data-reveal>
          Idee in azione.
          <br />
          <span className={styles.titleAccent}>Brand in movimento.</span>
        </h1>

        <p className={styles.tagline} data-reveal>
          Spot, brand film, content, eventi. Trasformiamo il pensiero in immagine concreta.
        </p>

        <div className={styles.ctas} data-reveal>
          <button className="btn btn-primary" onClick={openModal} ref={btnRef}>
            Start a project →
          </button>
          <a href="#works" className="btn btn-secondary">
            Vedi i lavori →
          </a>
        </div>

        <div className={styles.scrollCue} data-reveal>
          <span className={styles.scrollDot} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  );
}
