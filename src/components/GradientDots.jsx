import { motion } from 'framer-motion';
import styles from '../styles/GradientDots.module.css';

export default function GradientDots({
  dotSize = 8,
  spacing = 10,
  duration = 120,
  backgroundColor = '#080809',
}) {
  const hexSpacing = spacing * 1.732;

  return (
    <motion.div
      className={styles.dots}
      style={{
        backgroundColor,
        backgroundImage: `
          radial-gradient(circle at 50% 50%, transparent 1.5px, ${backgroundColor} 0 ${dotSize}px, transparent ${dotSize}px),
          radial-gradient(circle at 50% 50%, transparent 1.5px, ${backgroundColor} 0 ${dotSize}px, transparent ${dotSize}px),
          radial-gradient(circle at 50% 50%, #FFD60A, transparent 60%),
          radial-gradient(circle at 50% 50%, #FFE566, transparent 60%),
          radial-gradient(circle at 50% 50%, #E6C009, transparent 60%),
          radial-gradient(ellipse at 50% 50%, #CC9900, transparent 60%)
        `,
        backgroundSize: `
          ${spacing}px ${hexSpacing}px,
          ${spacing}px ${hexSpacing}px,
          200% 200%,
          200% 200%,
          200% 200%,
          200% ${hexSpacing}px
        `,
        backgroundPosition: `
          0px 0px, ${spacing / 2}px ${hexSpacing / 2}px,
          0% 0%,
          0% 0%,
          0% 0px
        `,
      }}
      animate={{
        backgroundPosition: [
          `0px 0px, ${spacing / 2}px ${hexSpacing / 2}px, 800% 400%, 1000% -400%, -1200% -600%, 400% ${hexSpacing}px`,
          `0px 0px, ${spacing / 2}px ${hexSpacing / 2}px, 0% 0%, 0% 0%, 0% 0%, 0% 0%`,
        ],
      }}
      transition={{
        backgroundPosition: {
          duration,
          ease: 'linear',
          repeat: Infinity,
        },
      }}
    />
  );
}
