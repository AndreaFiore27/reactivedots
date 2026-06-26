import DotBackground from './DotBackground';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from '../styles/ContentSystems.module.css';

export default function ContentSystems() {
  const contentRef = useScrollReveal();

  return (
    <section className={styles.section}>
      <DotBackground />
      <div className={styles.glow} />
      <div className={styles.inner} ref={contentRef}>
        <p className={styles.tag} data-reveal="fade">CONTENT SYSTEMS</p>
        <h2 className={styles.heading} data-reveal>
          <span className={styles.line}>
            <span className={styles.yellow}>NON</span> realizziamo <span className={styles.yellow}>SINGOLI CONTENUTI,</span>
          </span>
          <span className={styles.line}>
            ma progettiamo <span className={styles.yellow}>SISTEMI DI CONTENUTO.</span>
          </span>
        </h2>
        <p className={styles.subtitle} data-reveal="fade">
          Superiamo la logica del singolo deliverable a favore di ecosistemi pensati per generare valore nel tempo.
        </p>
        <p className={styles.quote} data-reveal="fade">
          Ogni contenuto non è un output, ma parte di un ecosistema che lavora per il brand.
        </p>
      </div>
    </section>
  );
}
