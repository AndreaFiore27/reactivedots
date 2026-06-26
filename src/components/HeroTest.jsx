import { useParams } from 'react-router-dom';
import Intro from './Intro';
import HeroV3 from './HeroV3';
import v01Webm from '../assets/videos/intro-v01.webm';
import v01Hevc from '../assets/videos/intro-v01.hevc.mp4';
import v02Webm from '../assets/videos/intro-v02.webm';
import v02Hevc from '../assets/videos/intro-v02.hevc.mp4';
import v03Webm from '../assets/videos/intro-v03.webm';
import v03Hevc from '../assets/videos/intro-v03.hevc.mp4';

/**
 * HeroTest — hero-only preview pages, one per eye-animation variant, so the
 * three intro clips can be compared against the same hero. Each is served as a
 * crisp ALPHA video (from the lossless .mov masters): WebM for Chrome/FF/Edge,
 * HEVC for Safari/iOS — transparency preserved, ~8× lighter than the GIFs.
 *   /prova/1 → v01 (yellow eye + yellow wipe)
 *   /prova/2 → v02 (portal, reveals the site)
 *   /prova/3 → v03 (portal with yellow accent)
 */
const VARIANTS = {
  1: { revealMs: 3500, videoSources: { webm: v01Webm, hevc: v01Hevc } },
  2: { revealMs: 3300, videoSources: { webm: v02Webm, hevc: v02Hevc } },
  3: { revealMs: 3300, videoSources: { webm: v03Webm, hevc: v03Hevc } },
};

export default function HeroTest() {
  const { n } = useParams();
  const variant = VARIANTS[n] || VARIANTS[1];

  return (
    <>
      <Intro revealMs={variant.revealMs} videoSources={variant.videoSources} />
      <HeroV3 />
    </>
  );
}
