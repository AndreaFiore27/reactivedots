import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import { useCountUp } from '../hooks/useCountUp';
import placeholderImg from '../assets/placeholder-portfolio.jpg';
import styles from '../styles/About.module.css';

function AnimatedStat({ number, suffix, label }) {
  const numericValue = parseInt(number, 10);
  const [counterRef, value] = useCountUp(numericValue, { duration: 2000 });

  return (
    <div className={styles.stat} ref={counterRef}>
      <span className={styles.statNumber}>{value}{suffix}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

const STATS = [
  { number: 100, suffix: '+', label: 'Progetti' },
  { number: 8, suffix: '', label: 'Anni di esperienza' },
  { number: 3, suffix: '', label: 'Premi creativi' },
];

export default function About() {
  const ref = useScrollReveal({ threshold: 0.05 });
  const headingRef = useSplitText({ delay: 25 });

  return (
    <section id="chi-siamo" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <p className={styles.tag} data-reveal>ABOUT US</p>
        <h2 className={styles.heading} ref={headingRef}>
          A STUDIO THAT MAKES THINGS REAL
        </h2>

        <div className={styles.video} data-reveal="scale">
          <img src={placeholderImg} alt="REACTIVEDOTS Studio" className={styles.videoPoster} />
          <div className={styles.playButton}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className={styles.stats} data-reveal="fade">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={styles.statGroup}>
              <AnimatedStat number={stat.number} suffix={stat.suffix} label={stat.label} />
              {i < STATS.length - 1 && <div className={styles.statDivider} />}
            </div>
          ))}
        </div>

        <a href="#contatti" className="btn btn-primary" data-reveal="fade">
          START A PROJECT WITH US →
        </a>
      </div>
    </section>
  );
}
