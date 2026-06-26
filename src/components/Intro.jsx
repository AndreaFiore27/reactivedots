import { useEffect, useRef, useState } from 'react';
import lottie from 'lottie-web';
import styles from '../styles/Intro.module.css';
import introGif from '../assets/intro.gif';

/**
 * Intro — fullscreen entrance animation for the home page.
 *
 * The branded GIF (dotted "WHERE IDEAS GET PRODUCED" wordmark whose central lens
 * opens and the type warps away) plays on a solid dark backdrop, then the overlay
 * lifts to reveal the hero and start its cascade.
 *
 * A GIF has no "ended" event and loops, so the reveal is scheduled from when the
 * image finishes loading (≈ when it starts playing), timed to land as the
 * animation plays out and before it would loop.
 *
 * `lottieSrc` (a URL/path) swaps the GIF/video for a Lottie eye animation loaded
 * straight from a static file (kept out of the JS bundle). It's an opaque clip,
 * so the page is revealed by fading the overlay when the animation completes.
 */
export default function Intro({
  src = introGif,
  revealMs = 3300,
  videoSources = null,
  lottieSrc = null,
}) {
  // Respect reduced-motion: skip the intro entirely, reveal the page at once.
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [visible, setVisible] = useState(!prefersReduced);
  const [leaving, setLeaving] = useState(false);
  const finishedRef = useRef(false);
  const revealRef = useRef(null);
  const lottieBoxRef = useRef(null);

  useEffect(() => {
    if (!visible) return;
    document.body.classList.add('intro-playing');
    // Absolute safety net in case the asset never loads. The Lottie eye is a
    // heavy file that may still be downloading on slow links, so give it longer.
    const safety = setTimeout(finish, lottieSrc ? 20000 : 8000);
    return () => {
      clearTimeout(safety);
      clearTimeout(revealRef.current);
      document.body.classList.remove('intro-playing');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // Lottie eye: load from a static path (out of the JS bundle), play once, and
  // lift the overlay the moment it completes.
  useEffect(() => {
    if (!visible || !lottieSrc || !lottieBoxRef.current) return;
    const anim = lottie.loadAnimation({
      container: lottieBoxRef.current,
      renderer: 'canvas',
      loop: false,
      autoplay: true,
      path: lottieSrc,
      // `slice` = cover: the eye always fills the full viewport height. The clip
      // is centred with generous black margins (≈ page black #080809), so the
      // crop only eats those margins on wide screens; on portrait the wordmark
      // edges crop while the central eye stays safe.
      rendererSettings: { preserveAspectRatio: 'xMidYMid slice', clearCanvas: true },
    });
    anim.addEventListener('complete', finish);
    // If the JSON fails to load, don't strand the visitor on a blank overlay.
    anim.addEventListener('data_failed', finish);
    return () => anim.destroy();
  }, [visible, lottieSrc]);

  // Start the reveal countdown once the GIF is loaded (≈ when it begins playing),
  // landing as the wordmark plays out (~3.4s) and before the loop restarts.
  function handleLoad() {
    if (revealRef.current != null) return;
    // The clip's mask is ~fully open by here (site revealed); lift before the
    // GIF would loop back to its opaque first frame (~4.04s).
    revealRef.current = setTimeout(finish, revealMs);
  }

  function finish() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    // Start the hero cascade as the overlay lifts.
    document.body.classList.remove('intro-playing');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('intro:done'));
    }
    setLeaving(true);
  }

  if (!visible) return null;

  // Alpha-video source must be chosen by browser, not by <source> order:
  // Safari ignores alpha in WebM/VP9 (plays it opaque) and needs HEVC-with-alpha;
  // everyone else uses the WebM. (Chrome can't do HEVC-alpha, so never give it that.)
  const isSafari =
    typeof navigator !== 'undefined' &&
    /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  const videoSrc = videoSources
    ? isSafari
      ? videoSources.hevc
      : videoSources.webm
    : null;

  return (
    <div
      className={`${styles.intro} ${leaving ? styles.leaving : ''}`}
      aria-hidden="true"
      onTransitionEnd={(e) => {
        if (e.propertyName === 'opacity' && leaving) setVisible(false);
      }}
    >
      {lottieSrc ? (
        <div ref={lottieBoxRef} className={`${styles.gif} ${styles.lottieStage}`} />
      ) : videoSrc ? (
        <video
          key={videoSrc}
          className={styles.gif}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onLoadedData={handleLoad}
          onError={finish}
        />
      ) : (
        <img className={styles.gif} src={src} alt="" onLoad={handleLoad} />
      )}
    </div>
  );
}
