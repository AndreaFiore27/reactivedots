import { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import PROJECTS from '../data/projects';
import CtaFinale from './CtaFinale';
import RelatedProjectsSlider from './RelatedProjectsSlider';
import styles from '../styles/ProjectDetailPage.module.css';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.slug === slug);

  const headingRef = useSplitText({ delay: 25 });
  const bodyRef = useScrollReveal({ threshold: 0.05 });
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Gallery slider state — infinite loop via clones
  const sliderRef = useRef(null);
  const scrollEndTimer = useRef(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const galleryLen = project?.gallery?.length || 0;
  const loops = galleryLen > 1;

  // Visual slides include a clone of the last at index 0 and a clone of the first at the end
  const slides = loops && project?.gallery
    ? [
        { img: project.gallery[galleryLen - 1], realIdx: galleryLen - 1, isClone: true },
        ...project.gallery.map((img, i) => ({ img, realIdx: i, isClone: false })),
        { img: project.gallery[0], realIdx: 0, isClone: true },
      ]
    : (project?.gallery || []).map((img, i) => ({ img, realIdx: i, isClone: false }));

  const scrollToVisual = (visualIdx, smooth = true) => {
    const el = sliderRef.current;
    if (!el) return;
    const target = el.children[visualIdx];
    if (!target) return;
    const left = target.offsetLeft - el.offsetLeft;
    if (smooth) {
      el.scrollTo({ left, behavior: 'smooth' });
    } else {
      // Instant silent jump — bypass CSS scroll-behavior: smooth synchronously
      el.style.scrollBehavior = 'auto';
      el.scrollLeft = left;
      el.style.scrollBehavior = '';
    }
  };

  const currentVisualIdx = () => {
    const el = sliderRef.current;
    if (!el) return 0;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const dist = Math.abs(el.children[i].offsetLeft - el.offsetLeft - el.scrollLeft);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }
    return best;
  };

  const advance = (delta) => {
    if (!loops && (galleryIdx + delta < 0 || galleryIdx + delta >= galleryLen)) return;
    scrollToVisual(currentVisualIdx() + delta, true);
  };

  const goToReal = (realIdx) => {
    scrollToVisual(loops ? realIdx + 1 : realIdx, true);
  };

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const visualIdx = currentVisualIdx();
    // Update the user-facing counter immediately (map clone -> real)
    let realIdx;
    if (!loops) realIdx = visualIdx;
    else if (visualIdx === 0) realIdx = galleryLen - 1;
    else if (visualIdx === slides.length - 1) realIdx = 0;
    else realIdx = visualIdx - 1;
    if (realIdx !== galleryIdx) setGalleryIdx(realIdx);
  };

  // Silent jump on a clone, fired exactly when the scroll comes to rest
  useEffect(() => {
    if (!loops) return;
    const el = sliderRef.current;
    if (!el) return;
    const settleJump = () => {
      const v = currentVisualIdx();
      if (v === 0) scrollToVisual(slides.length - 2, false);      // clone-of-last -> real last
      else if (v === slides.length - 1) scrollToVisual(1, false); // clone-of-first -> real first
    };
    const supportsScrollEnd = 'onscrollend' in el;
    if (supportsScrollEnd) {
      el.addEventListener('scrollend', settleJump);
      return () => el.removeEventListener('scrollend', settleJump);
    }
    // Fallback: debounce on scroll events
    const onScroll = () => {
      clearTimeout(scrollEndTimer.current);
      scrollEndTimer.current = setTimeout(settleJump, 80);
    };
    el.addEventListener('scroll', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      clearTimeout(scrollEndTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loops, slides.length]);

  // Position at the first real slide on mount / project change
  useEffect(() => {
    if (!loops) return;
    requestAnimationFrame(() => scrollToVisual(1, false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, loops]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight' && project?.gallery) {
        setLightboxIdx((i) => (i + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft' && project?.gallery) {
        setLightboxIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, project]);

  if (!project) {
    return (
      <section className={styles.notFound}>
        <h1>Progetto non trovato</h1>
        <Link to="/progetti" className={styles.backLink}>← Torna ai progetti</Link>
      </section>
    );
  }

  const related = PROJECTS.filter(
    (p) => p.category === project.category && p.slug !== project.slug
  )
    .concat(
      PROJECTS.filter(
        (p) => p.category !== project.category && p.slug !== project.slug
      )
    )
    .slice(0, 3);

  return (
    <article className={styles.page}>
      {/* Blurred background tinted dal cover */}
      <div
        className={styles.bgBlur}
        style={{ backgroundImage: `url(${project.image})` }}
      />

      {/* HERO */}
      <header className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={project.image} alt={project.title} className={styles.heroImg} />
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroInner}>
          <Link to="/progetti" className={styles.backLink}>
            ← Torna ai progetti
          </Link>

          <span className={styles.tag}>{project.category}</span>

          <h1 className={styles.heroTitle} ref={headingRef}>
            {project.title}
          </h1>

          <div className={styles.heroMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Cliente</span>
              <span className={styles.metaValue}>{project.client}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Anno</span>
              <span className={styles.metaValue}>{project.year}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Durata</span>
              <span className={styles.metaValue}>{project.duration}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Team</span>
              <span className={styles.metaValue}>{project.team} persone</span>
            </div>
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className={styles.body} ref={bodyRef}>
        {/* STATS */}
        <div className={styles.stats} data-reveal="fade">
          {project.results.map((r) => (
            <div key={r.label} className={styles.statItem}>
              <span className={styles.statValue}>{r.value}</span>
              <span className={styles.statLabel}>{r.label}</span>
            </div>
          ))}
        </div>

        {/* OVERVIEW */}
        <div className={styles.overview} data-reveal>
          <h3 className={styles.sectionTitle}>Il Progetto</h3>
          <p className={styles.overviewText}>{project.desc}</p>
        </div>

        {/* DELIVERABLES */}
        <div className={styles.deliverables} data-reveal="fade">
          <span className={styles.deliverablesLabel}>DELIVERABLES</span>
          <span className={styles.deliverablesValue}>{project.deliverables}</span>
        </div>

        {/* CHALLENGE + APPROACH */}
        <div className={styles.row}>
          <div className={styles.col} data-reveal>
            <h3 className={styles.sectionTitle}>La Sfida</h3>
            <p className={styles.colText}>{project.challenge}</p>
          </div>
          <div className={styles.col} data-reveal>
            <h3 className={styles.sectionTitle}>Il Nostro Approccio</h3>
            <p className={styles.colText}>{project.approach}</p>
          </div>
        </div>

        {/* VIDEO */}
        {project.videoUrl && (
          <div className={styles.videoSection} data-reveal>
            <h3 className={styles.sectionTitle}>Showreel</h3>
            <div className={styles.videoWrap}>
              <iframe
                src={project.videoUrl}
                title={`${project.title} — Showreel`}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className={styles.videoFrame}
              />
            </div>
          </div>
        )}

        {/* WORKFLOW */}
        <div className={styles.workflowSection} data-reveal>
          <h3 className={styles.sectionTitle}>Il Nostro Workflow</h3>
          <div className={styles.workflow}>
            {project.workflow.map((step, idx) => (
              <div key={step} className={styles.workflowStep}>
                <span className={styles.workflowNum}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className={styles.workflowLabel}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* GALLERY — editorial horizontal slider */}
        {project.gallery && project.gallery.length > 0 && (
          <div className={styles.gallerySection} data-reveal>
            <div className={styles.galleryHeader}>
              <h3 className={styles.sectionTitle}>Gallery</h3>
              <div className={styles.galleryControls}>
                <span className={styles.galleryCounter}>
                  <span className={styles.galleryCurrent}>
                    {String(galleryIdx + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.gallerySep}>/</span>
                  <span className={styles.galleryTotal}>
                    {String(galleryLen).padStart(2, '0')}
                  </span>
                </span>
                {galleryLen > 1 && (
                  <>
                    <button
                      type="button"
                      className={styles.galleryBtn}
                      onClick={() => advance(-1)}
                      aria-label="Slide precedente"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className={styles.galleryBtn}
                      onClick={() => advance(1)}
                      aria-label="Slide successiva"
                    >
                      →
                    </button>
                  </>
                )}
              </div>
            </div>
            <div
              className={styles.gallerySlider}
              ref={sliderRef}
              onScroll={handleSliderScroll}
            >
              {slides.map((s, i) => (
                <div
                  key={i}
                  className={styles.gallerySlide}
                  onClick={() => setLightboxIdx(s.realIdx)}
                  aria-hidden={s.isClone || undefined}
                >
                  <img src={s.img} alt={s.isClone ? '' : `${project.title} — ${s.realIdx + 1}`} />
                  <span className={styles.gallerySlideNum}>
                    {String(s.realIdx + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>

            {galleryLen > 1 && (
              <div className={styles.galleryThumbs} role="tablist" aria-label="Anteprime gallery">
                {project.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === galleryIdx}
                    aria-label={`Vai a slide ${i + 1}`}
                    onClick={() => goToReal(i)}
                    className={`${styles.galleryThumb} ${i === galleryIdx ? styles.galleryThumbActive : ''}`}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SERVICES + GEAR */}
        <div className={styles.row}>
          <div className={styles.col} data-reveal>
            <h3 className={styles.sectionTitle}>Servizi</h3>
            <div className={styles.tagsList}>
              {project.services.map((s) => (
                <span key={s} className={styles.servicePill}>{s}</span>
              ))}
            </div>
          </div>
          <div className={styles.col} data-reveal>
            <h3 className={styles.sectionTitle}>Attrezzatura</h3>
            <div className={styles.tagsList}>
              {project.gear.map((g) => (
                <span key={g} className={styles.servicePill}>{g}</span>
              ))}
            </div>
          </div>
        </div>

        {/* RELATED — slider 16:9 attiva / 9:16 laterali */}
        {related.length > 0 && (
          <div className={styles.relatedSection} data-reveal>
            <RelatedProjectsSlider projects={related} align="left" title="Progetti Correlati" />
          </div>
        )}
      </div>

      <CtaFinale />

      {/* LIGHTBOX */}
      {lightboxIdx !== null && project.gallery && (
        <div
          className={styles.lightbox}
          onClick={() => setLightboxIdx(null)}
        >
          <button
            className={styles.lightboxClose}
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(null);
            }}
            aria-label="Chiudi"
          >
            ✕
          </button>

          {project.gallery.length > 1 && (
            <>
              <button
                className={`${styles.lightboxArrow} ${styles.lightboxArrowLeft}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
                }}
                aria-label="Precedente"
              >
                ←
              </button>
              <button
                className={`${styles.lightboxArrow} ${styles.lightboxArrowRight}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((i) => (i + 1) % project.gallery.length);
                }}
                aria-label="Successivo"
              >
                →
              </button>
            </>
          )}

          <img
            src={project.gallery[lightboxIdx]}
            alt={`${project.title} — ${lightboxIdx + 1}`}
            className={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />

          <div className={styles.lightboxCounter}>
            {lightboxIdx + 1} / {project.gallery.length}
          </div>
        </div>
      )}
    </article>
  );
}
