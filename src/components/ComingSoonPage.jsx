import Intro from './Intro';
import HeroComingSoon from './HeroComingSoon';

/**
 * ComingSoonPage — the Coming Soon hero (video background) opened by the branded
 * "eye" Lottie intro. The eye is an opaque clip that plays once and then lifts to
 * reveal the hero and start its cascade. Routed as /coming-soon/:n; the variant
 * number is kept for the URL but the eye is now a single definitive animation.
 */
const EYE_LOTTIE = '/reactiveDots_logo_special.json';

export default function ComingSoonPage() {
  return (
    <>
      <Intro lottieSrc={EYE_LOTTIE} />
      <HeroComingSoon gated />
    </>
  );
}
