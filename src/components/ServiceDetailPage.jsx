import { useEffect, useContext, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import SERVICES from '../data/services';
import PROJECTS from '../data/projects';
import { ModalContext } from '../App';
import MarqueeBanner from './MarqueeBanner';
import Process from './Process';
import CtaFinale from './CtaFinale';
import RelatedProjectsSlider from './RelatedProjectsSlider';
import styles from '../styles/ServiceDetailPage.module.css';


export default function ServiceDetailPage() {
  const { slug } = useParams();
  const openModal = useContext(ModalContext);
  const service = SERVICES.find((s) => s.slug === slug);

  const heroContentRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Scroll reveal refs — rootMargin negativo per triggherare quando la sezione
  // è davvero visibile al centro del viewport (non appena entra dal basso)
  const revealMargin = '-20% 0px -20% 0px';
  const approachRef = useScrollReveal({ threshold: 0, rootMargin: revealMargin });
  const offerRef = useScrollReveal({ threshold: 0, rootMargin: revealMargin, stagger: 80 });
  const idealRef = useScrollReveal({ threshold: 0, rootMargin: revealMargin, stagger: 100 });
  const faqRef = useScrollReveal({ threshold: 0, rootMargin: revealMargin, stagger: 80 });
  const relatedRef = useScrollReveal({ threshold: 0, rootMargin: revealMargin, stagger: 100 });

  // Split-text refs per ogni heading di sezione
  const approachHeadingRef = useSplitText({ delay: 25 });
  const offerHeadingRef = useSplitText({ delay: 25 });
  const idealHeadingRef = useSplitText({ delay: 25 });
  const faqHeadingRef = useSplitText({ delay: 25 });
  const relatedHeadingRef = useSplitText({ delay: 25 });

  const handleCta = () => openModal(service?.name);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Hero reveal animation — stessa identica logica di Hero.jsx (home)
  useEffect(() => {
    const el = heroContentRef.current;
    if (!el) return;
    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const children = el.querySelectorAll('[data-hero-reveal]');
    children.forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(50px)';
      child.style.transition = `opacity 1s ${ease} ${0.4 + i * 0.18}s, transform 1s ${ease} ${0.4 + i * 0.18}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        });
      });
    });
  }, [slug]);

  if (!service) {
    return (
      <section className={styles.notFound}>
        <h1>Servizio non trovato</h1>
        <Link to="/" className={styles.backLink}>← Torna alla home</Link>
      </section>
    );
  }

  // Filtra per categoria, poi completa con altri progetti per arrivare a 4
  const primaryRelated = service.relatedCategory
    ? PROJECTS.filter((p) => p.category === service.relatedCategory)
    : [];
  const fillerRelated = PROJECTS.filter(
    (p) => !primaryRelated.find((r) => r.slug === p.slug)
  );
  const relatedProjects = [...primaryRelated, ...fillerRelated].slice(0, 4);

  return (
    <article className={styles.page}>
      {/* ─── HERO ─── */}
      <section className={styles.hero}>
        {service.coverImage && (
          <div className={styles.heroBg}>
            <img src={service.coverImage} alt="" className={styles.heroBgImg} />
            <div className={styles.heroBgOverlay} />
          </div>
        )}

        <div className={styles.heroInner} ref={heroContentRef}>
          <Link to="/" className={styles.heroBackLink} data-hero-reveal>
            ← Torna alla home
          </Link>

          <h1 className={styles.heroTitle} data-hero-reveal>
            {service.name}
          </h1>

          <p className={styles.heroTagline} data-hero-reveal>
            {service.tagline}
          </p>

          <div className={styles.heroCtaRow} data-hero-reveal>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCta}
            >
              {service.ctaButton} →
            </button>
            <a href="#process" className="btn btn-secondary">
              Scopri il processo →
            </a>
          </div>

        </div>
      </section>

      <div className={styles.body}>
        {/* ─── APPROCCIO + SHOWREEL — sezione unificata ─── */}
        <section className={styles.approachSection} ref={approachRef}>
          <div className={styles.approachInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag} data-reveal="fade">APPROCCIO</p>
              <h2 className={styles.sectionHeading} ref={approachHeadingRef}>
                Il nostro approccio
              </h2>
              <p className={styles.sectionSubtitle} data-reveal="fade">
                Ascolto, direzione creativa forte, esecuzione cinematografica. Il modo migliore per capire come lavoriamo è vederlo in azione.
              </p>
            </div>

            {service.showreelUrl && (
              <div
                className={`${styles.approachVideo} ${videoPlaying ? styles.approachVideoPlaying : ''}`}
                data-reveal="scale"
                onClick={() => setVideoPlaying(true)}
              >
                {videoPlaying ? (
                  <iframe
                    src={`${service.showreelUrl}?autoplay=1`}
                    title={`${service.name} — Showreel`}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    className={styles.approachVideoFrame}
                  />
                ) : (
                  <>
                    <img
                      src={service.coverImage}
                      alt={`${service.name} — Showreel`}
                      className={styles.approachVideoPoster}
                    />
                    <div className={styles.approachPlayBtn}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                      </svg>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        <MarqueeBanner variant="a" />

        {/* ─── WHAT WE OFFER ─── */}
        <section className={styles.offerSection} ref={offerRef}>
          <div className={styles.offerInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag} data-reveal="fade">DELIVERABLES</p>
              <h2 className={styles.sectionHeading} ref={offerHeadingRef}>
                Cosa consegniamo
              </h2>
              <p className={styles.sectionSubtitle} data-reveal="fade">
                Zero ambiguità su cosa riceverai. Format master pronti per ogni piattaforma, versioni adattate e tutti gli asset di supporto.
              </p>
            </div>
            <div className={styles.offerGrid}>
              {service.whatWeOffer.map((item, i) => (
                <div key={item} className={styles.offerItem} data-reveal="fade">
                  <span className={styles.offerNum}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.offerLabel}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ─── IDEAL FOR ─── */}
        <section className={styles.idealSection} ref={idealRef}>
          <div className={styles.idealInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag} data-reveal="fade">IDEAL FOR</p>
              <h2 className={styles.sectionHeading} ref={idealHeadingRef}>
                Questo servizio fa per te
              </h2>
              <p className={styles.sectionSubtitle} data-reveal="fade">
                Non siamo per tutti — ed è un bene. Questo servizio dà il massimo con brand che hanno visione chiara e ambizione concreta.
              </p>
            </div>
            <ul className={styles.idealList}>
              {service.idealFor.map((item) => (
                <li key={item} className={styles.idealItem} data-reveal="fade">
                  <span className={styles.idealCheck}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={styles.inlineCta} data-reveal="fade">
              <span className={styles.inlineCtaText}>Ti riconosci in questo profilo?</span>
              <button type="button" className={styles.inlineCtaButton} onClick={handleCta}>
                Parliamone →
              </button>
            </div>
          </div>
        </section>


        {/* ─── PROCESS — stesso componente della home ─── */}
        <Process />


        {/* ─── FAQ ─── */}
        <section className={styles.faqSection} ref={faqRef}>
          <div className={styles.faqInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionTag} data-reveal="fade">FAQ</p>
              <h2 className={styles.sectionHeading} ref={faqHeadingRef}>
                Domande frequenti
              </h2>
              <p className={styles.sectionSubtitle} data-reveal="fade">
                Le domande che ci vengono fatte più spesso. Non trovi quello che cerchi? Scrivici direttamente.
              </p>
            </div>
            <div className={styles.faqList}>
              {service.faq.map((item, i) => (
                <div
                  key={item.q}
                  className={`${styles.faqItem} ${openFaq === i ? styles.faqItemOpen : ''}`}
                  data-reveal="fade"
                >
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className={styles.faqIcon}>
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  <div className={styles.faqAnswerWrap}>
                    <p className={styles.faqAnswer}>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={`${styles.inlineCta} ${styles.inlineCtaFaq}`} data-reveal="fade">
              <span className={styles.inlineCtaText}>Hai altre domande?</span>
              <button type="button" className={styles.inlineCtaButton} onClick={handleCta}>
                Scrivici →
              </button>
            </div>
          </div>
        </section>

        <MarqueeBanner variant="a" />

        {/* ─── RELATED PROJECTS ─── */}
        {relatedProjects.length > 0 && (
          <section className={styles.relatedSection} ref={relatedRef}>
            <div className={styles.relatedInner}>
              <div className={styles.sectionHeader}>
                <p className={styles.sectionTag} data-reveal="fade">SELECTED WORK</p>
                <h2 className={styles.sectionHeading} ref={relatedHeadingRef}>
                  Progetti correlati
                </h2>
                <p className={styles.sectionSubtitle} data-reveal="fade">
                  Alcuni dei progetti più recenti che abbiamo firmato in questo ambito. Ogni lavoro è una storia diversa, un brief diverso, un risultato concreto.
                </p>
              </div>
            </div>
            <RelatedProjectsSlider projects={relatedProjects} />
            <div className={styles.relatedInner}>
              <div className={styles.relatedCtaWrap}>
                <Link to="/progetti" className={styles.relatedCta}>
                  Vedi tutti i progetti →
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ─── CTA FINALE — stesso componente della home ─── */}
      <CtaFinale />
    </article>
  );
}
