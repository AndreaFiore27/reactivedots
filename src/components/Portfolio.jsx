import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import { useParallax } from '../hooks/useParallax';
import PROJECTS from '../data/projects';
import styles from '../styles/Portfolio.module.css';

export default function Portfolio() {
  const headerRef = useScrollReveal();
  const headingRef = useSplitText({ delay: 25 });
  const gridRef = useScrollReveal({ threshold: 0.05, stagger: 120 });
  const parallaxRef = useParallax({ speed: 0.04 });
  const navigate = useNavigate();

  const gridCombinedRef = (el) => {
    gridRef.current = el;
    parallaxRef.current = el;
  };

  return (
    <section id="works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header} ref={headerRef}>
          <div className={styles.headerTitle}>
            <p className={styles.sectionTag} data-reveal="fade">PORTFOLIO</p>
            <h2 className={styles.heading} ref={headingRef}>
              SELECTED WORK
            </h2>
          </div>
        </div>

        <div className={styles.grid} ref={gridCombinedRef}>
          {PROJECTS.slice(0, 6).map((p) => (
            <div
              key={p.title}
              className={styles.item}
              data-reveal="scale"
              onClick={() => navigate(`/progetti/${p.slug}`)}
            >
              <img src={p.image} alt={p.title} className={styles.img} />
              <div className={styles.overlay} />
              <div className={styles.content}>
                <div className={styles.tag}>{p.tag}</div>
                <div className={styles.title}>
                  {p.shortTitle[0]}<br />{p.shortTitle[1]}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <a
            href="/progetti"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              navigate('/progetti');
            }}
          >
            Tutti i progetti →
          </a>
        </div>
      </div>
    </section>
  );
}
