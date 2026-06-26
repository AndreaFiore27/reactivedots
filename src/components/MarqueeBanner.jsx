import styles from '../styles/MarqueeBanner.module.css';
import pittogramma from '../assets/reactiveDots_pittogramma.png';

const WORDS = ['COMMERCIALS', 'BRAND FILMS', 'PHOTOGRAPHY', 'MOTION', 'EVENTS', 'BRANDED CONTENT'];

export default function MarqueeBanner({ variant = 'a', reverse = false }) {
  const variantClass = {
    a: styles.variantA,
    a1: styles.variantA1,
    a2: styles.variantA2,
    a3: styles.variantA3,
    a4: styles.variantA4,
    b: styles.variantB,
    c: styles.variantC,
  }[variant.toLowerCase()] || styles.variantA;

  return (
    <div className={styles.wrap}>
      <svg className={styles.filterSvg} xmlns="http://www.w3.org/2000/svg">
        {/* Gaffer matte noise (variantA2) */}
        <filter id="tapeNoise">
          <feTurbulence type="fractalNoise" baseFrequency="1.8" numOctaves="2" seed="7" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.15 0" />
          <feComposite in2="SourceGraphic" operator="in" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode />
          </feMerge>
        </filter>
      </svg>
      <div className={`${styles.banner} ${variantClass} ${reverse ? styles.reverse : ''}`}>
        <div className={styles.track}>
          {[...Array(6)].map((_, copy) => (
            <span key={copy} className={styles.group}>
              {WORDS.map((word, j) => (
                <span key={j} className={styles.item}>
                  {word}
                  <img src={pittogramma} alt="" className={styles.sep} />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
