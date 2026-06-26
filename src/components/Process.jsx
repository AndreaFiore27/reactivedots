import { Fragment, useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import styles from '../styles/Process.module.css';

const STEPS = [
  {
    num: '01',
    title: 'BRIEF',
    desc: 'Il brief non è un modulo — è una conversazione. Chi sei, cosa vuoi dire, a chi vuoi dirlo e perché. Analizziamo contesto, posizionamento e obiettivi concreti.',
  },
  {
    num: '02',
    title: 'IDEA',
    desc: 'Non presentiamo opzioni infinite — presentiamo la direzione giusta, motivata e realizzabile. Storyboard, moodboard, art direction. Il pensiero prima del set.',
  },
  {
    num: '03',
    title: 'MAKE',
    desc: 'Sul set con team selezionato e attrezzatura professionale. Controllo totale dall\'illuminazione all\'ultimo frame girato. La strategia diventa immagine reale.',
  },
  {
    num: '04',
    title: 'SHIP',
    desc: 'Editing, color grading, sound design, motion. File master pronti per ogni piattaforma e formato, con indicazioni di utilizzo. Nessuna sorpresa nell\'ultimo miglio.',
  },
];

export default function Process() {
  const headerRef = useScrollReveal();
  const headingRef = useSplitText({ delay: 25 });
  const gridRef = useScrollReveal({ threshold: 0.05, stagger: 120 });
  const cardsRef = useRef([]);
  const connectorsRef = useRef([]);

  // IntersectionObserver: quando la grid entra in view, "accendi" cards e connettori in sequenza
  useEffect(() => {
    const grid = document.querySelector(`.${styles.grid}`);
    if (!grid) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // Stagger reveal: ogni card si "accende" dopo l'altra
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            setTimeout(() => card.classList.add(styles.isLit), 200 + i * 250);
          });
          connectorsRef.current.forEach((conn, i) => {
            if (!conn) return;
            setTimeout(() => conn.classList.add(styles.isLit), 350 + i * 250);
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(grid);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="processo" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header} ref={headerRef}>
          <p className={styles.tag} data-reveal>COME LAVORIAMO</p>
          <h2 className={styles.heading} ref={headingRef}>THE PROCESS</h2>
          <p className={styles.subtitle} data-reveal="fade">
            Non separiamo il pensiero dalla produzione. Ogni progetto segue un percorso chiaro — dal primo incontro alla consegna finale — con un unico team che controlla qualità, tempi e visione creativa.
          </p>
        </div>

        <div className={styles.grid} ref={gridRef}>
          {STEPS.map((step, i) => (
            <Fragment key={step.num}>
              <div
                className={styles.card}
                data-reveal="scale"
                ref={(el) => (cardsRef.current[i] = el)}
              >
                <span className={styles.num}>{step.num}</span>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.desc}>{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={styles.connector}
                  ref={(el) => (connectorsRef.current[i] = el)}
                  style={{ '--rd-line-delay': `${i * 1.2}s` }}
                  aria-hidden="true"
                >
                  <div className={styles.connectorLine} />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
