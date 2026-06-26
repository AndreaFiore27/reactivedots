import { useContext } from 'react';
import { ModalContext } from '../App';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useMagnetic } from '../hooks/useMagnetic';
import styles from '../styles/CtaFinale.module.css';

export default function CtaFinale() {
  const openModal = useContext(ModalContext);
  const ref = useScrollReveal();
  const btnRef = useMagnetic({ strength: 0.25 });

  return (
    <section className={styles.section}>
      <div className={styles.bubbles} aria-hidden="true">
        <span className={`${styles.bubble} ${styles.b1}`} />
        <span className={`${styles.bubble} ${styles.b2}`} />
        <span className={`${styles.bubble} ${styles.b3}`} />
        <span className={`${styles.bubble} ${styles.b4}`} />
      </div>
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.glow} />
      <div className={styles.inner} ref={ref}>
        <p className={styles.tag} data-reveal="fade">FROM CONCEPT TO CONTENT</p>
        <h2 className={styles.heading} data-reveal>
          HAI UN PROGETTO<br />
          IN MENTE<span className={styles.dot}>?</span>
        </h2>
        <p className={styles.subtitle} data-reveal="fade">
          Raccontaci la tua idea. Ti rispondiamo entro 48 ore con una proposta concreta — nessun impegno, solo una conversazione.
        </p>
        <button className={`btn btn-primary ${styles.cta}`} onClick={openModal} data-reveal="fade" ref={btnRef}>
          INIZIA UN PROGETTO
          <span className={styles.arrow}>→</span>
        </button>
      </div>
    </section>
  );
}
