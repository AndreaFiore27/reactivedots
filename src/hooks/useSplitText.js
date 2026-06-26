import { useEffect, useRef } from 'react';

/**
 * Splits heading text into individual <span> per character,
 * then reveals them sequentially when the element enters the viewport.
 */
export function useSplitText({ threshold = 0.3, delay = 30, baseDelay = 0 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Split text nodes into individual character spans
    const splitNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < text.length; i++) {
          const span = document.createElement('span');
          span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
          span.style.display = 'inline-block';
          span.style.opacity = '0';
          span.style.transform = 'translateY(40px) rotateX(45deg)';
          span.style.transition = 'none';
          span.classList.add('split-char');
          frag.appendChild(span);
        }
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // Process child nodes (e.g. <span>, <br>)
        Array.from(node.childNodes).forEach(splitNode);
      }
    };

    // Save original HTML to restore if needed
    const originalHTML = el.innerHTML;
    Array.from(el.childNodes).forEach(splitNode);

    const chars = el.querySelectorAll('.split-char');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          chars.forEach((char, i) => {
            const d = baseDelay + i * delay;
            char.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${d}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${d}ms`;
            char.style.opacity = '1';
            char.style.transform = 'translateY(0) rotateX(0deg)';
          });
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.innerHTML = originalHTML;
    };
  }, [threshold, delay, baseDelay]);

  return ref;
}
