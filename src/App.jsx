import { useState, useEffect, createContext } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import DotBackground from './components/DotBackground';
import MarqueeBanner from './components/MarqueeBanner';
import ContactModal from './components/ContactModal';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeroV1 from './components/HeroV1';
import HeroV2 from './components/HeroV2';
import HeroV3 from './components/HeroV3';
import HeroV4 from './components/HeroV4';
import HeroV5 from './components/HeroV5';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import BoldStatement from './components/BoldStatement';
import Process from './components/Process';
import About from './components/About';
import CtaFinale from './components/CtaFinale';
import Footer from './components/Footer';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailPage from './components/ProjectDetailPage';
import ServiceDetailPage from './components/ServiceDetailPage';
import CrewPage from './components/CrewPage';
import TalentPage from './components/TalentPage';
import HeroTest from './components/HeroTest';
import HeroComingSoon from './components/HeroComingSoon';
import ComingSoonPage from './components/ComingSoonPage';
import ComingSoonNav from './components/ComingSoonNav';

export const ModalContext = createContext();

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      // wait for the new route to mount
      const tryScroll = (attempt = 0) => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (attempt < 10) {
          setTimeout(() => tryScroll(attempt + 1), 80);
        }
      };
      tryScroll();
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);
  return null;
}

function pickHero() {
  if (typeof window === 'undefined') return <HeroV3 />;
  const v = new URLSearchParams(window.location.search).get('hero');
  switch (v) {
    case '0': return <Hero />;
    case '1': return <HeroV1 />;
    case '2': return <HeroV2 />;
    case '3': return <HeroV3 />;
    case '4': return <HeroV4 />;
    case '5': return <HeroV5 />;
    default: return <HeroV3 />;
  }
}

function HomePage() {
  return (
    <>
      <Intro />
      {pickHero()}
      <Services />
      <MarqueeBanner variant="a" />
      <Portfolio />
      <BoldStatement />
      <Process />
      <MarqueeBanner variant="a" />
      <About />
      <CtaFinale />
    </>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState(null);

  // The coming-soon page is a standalone experience: it gets its own placeholder
  // nav and drops the site chrome (main navbar, footer, reactive-dots backdrop).
  const location = useLocation();
  const isComingSoon = location.pathname.startsWith('/coming-soon');

  // Apple-style card border rotation — updates --rd-card-angle globally via rAF
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const angle = (((now - start) / 2500) * 360) % 360;
      document.documentElement.style.setProperty('--rd-card-angle', angle + 'deg');
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const openModal = (service) => {
    setPrefilledService(typeof service === 'string' ? service : null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setPrefilledService(null);
  };

  return (
    <ModalContext.Provider value={openModal}>
      {/* reactive-dots backdrop — global, incl. the coming-soon page where the
          hero video fades into it at the bottom (same treatment as the home hero) */}
      <DotBackground />
      <CustomCursor />
      {isComingSoon ? (
        <ComingSoonNav />
      ) : (
        <Navbar onCtaClick={() => openModal()} />
      )}
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/progetti" element={<ProjectsPage />} />
        <Route path="/progetti/:slug" element={<ProjectDetailPage />} />
        <Route path="/servizi/:slug" element={<ServiceDetailPage />} />
        <Route path="/network/crew" element={<CrewPage />} />
        <Route path="/network/talent" element={<TalentPage />} />
        <Route path="/prova/:n" element={<HeroTest />} />
        <Route path="/coming-soon" element={<HeroComingSoon />} />
        <Route path="/coming-soon/:n" element={<ComingSoonPage />} />
      </Routes>
      {!isComingSoon && <Footer />}
      <ContactModal
        isOpen={modalOpen}
        onClose={closeModal}
        prefilledService={prefilledService}
      />
    </ModalContext.Provider>
  );
}
