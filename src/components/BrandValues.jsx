import DotBackground from './DotBackground';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from '../styles/BrandValues.module.css';

const VALUES = [
  { num: '01', title: 'INTENZIONE', desc: 'Ogni frame ha un perché. Ogni scelta visiva risponde a una strategia.' },
  { num: '02', title: 'REATTIVITÀ', desc: 'La nostra struttura snella risponde con velocità senza perdere qualità.' },
  { num: '03', title: 'AUTENTICITÀ', desc: 'Lavoriamo con storie vere, volti reali, emozioni genuine. Non produciamo patinatura.' },
  { num: '04', title: 'PRECISIONE', desc: 'La differenza tra buono e memorabile sta nei dettagli. Ogni strato con la stessa cura.' },
  { num: '05', title: 'PARTENARIATO', desc: 'Non siamo fornitori. Un fornitore esegue. Un partner pensa. Portiamo il nostro punto di vista.' },
  { num: '06', title: 'EVOLUZIONE', desc: "L'AI, i nuovi formati, la frammentazione dei media — non minacce ma opportunità." },
];

export default function BrandValues() {
  const headerRef = useScrollReveal();
  const listRef = useScrollReveal({ threshold: 0.05, stagger: 100 });

  return (
    <section className={styles.section}>
      <DotBackground />
      <div className={styles.inner}>
        <div className={styles.header} ref={headerRef}>
          <p className={styles.tag} data-reveal="fade">BRAND VALUES</p>
          <h2 className={styles.heading} data-reveal>WHAT WE STAND FOR<span className={styles.pulseDot}>&#9679;</span></h2>
        </div>

        <div className={styles.list} ref={listRef}>
          {VALUES.map((v) => (
            <div key={v.num} className={styles.row} data-reveal>
              <div className={styles.left}>
                <span className={styles.num}>{v.num}</span>
                <h3 className={styles.title}>{v.title}</h3>
              </div>
              <p className={styles.desc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
