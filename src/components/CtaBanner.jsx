import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from '../styles/CtaBanner.module.css';

export default function CtaBanner({ onCtaClick }) {
  const ref = useScrollReveal();

  return (
    <section className={styles.section}>
      <div className={styles.dotOverlay} />
      <div className={styles.inner} ref={ref}>
        <span className={styles.tag} data-reveal="fade">FROM CONCEPT TO CONTENT</span>
        <h2 className={styles.heading} data-reveal>
          IDEAS ARE NOT ENOUGH.<br />
          MAKE THEM REAL<span className={styles.pulseDot}>●</span>
        </h2>
        <p className={styles.subtitle} data-reveal="fade">
          Hai un progetto, un brief, o anche solo un'idea? Parliamone.<br />
          Ti rispondiamo entro 48 ore con una proposta concreta.
        </p>
        <div className={styles.actions} data-reveal="fade">
          <a href="/#contatti" className={styles.btnPrimary} onClick={onCtaClick}>
            Richiedi preventivo
            <span className={styles.arrow}>→</span>
          </a>
          <a href="/#works" className={styles.btnSecondary} onClick={onCtaClick}>
            Vedi i lavori
          </a>
        </div>
      </div>
      <div className={styles.stripe} />
    </section>
  );
}
