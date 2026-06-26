import { useEffect, useRef } from 'react';

/**
 * Applies a subtle parallax translateY to child images inside
 * each element matching `itemSelector` within the container.
 * The image moves slower than the scroll, creating depth.
 */
export function useParallax({ speed = 0.12, imgSelector = 'img' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let raf;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const items = container.children;
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const rect = item.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const viewCenter = window.innerHeight / 2;
          const offset = (center - viewCenter) * speed;
          // Clamp offset to prevent gaps
          const maxOffset = rect.height * 0.04;
          const clamped = Math.max(-maxOffset, Math.min(maxOffset, offset));
          const img = item.querySelector(imgSelector);
          if (img) {
            img.style.transform = `translateY(${clamped}px) scale(1.12)`;
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed, imgSelector]);

  return ref;
}
