import { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import pittogramma from '../assets/pittogramma.json';
import styles from '../styles/SectionDivider.module.css';

export default function SectionDivider() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: pittogramma,
    });
    return () => anim.destroy();
  }, []);

  return (
    <div className={styles.divider} aria-hidden="true">
      <div ref={ref} className={styles.dot} />
    </div>
  );
}
