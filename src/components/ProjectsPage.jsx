import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import PROJECTS from '../data/projects';
import CtaFinale from './CtaFinale';
import styles from '../styles/ProjectsPage.module.css';

import logoVergnano from '../assets/clients/vergnano.webp';
import logoTorinoFC from '../assets/clients/torino-fc.png';
import logoKappa from '../assets/clients/kappa.png';
import logoLigier from '../assets/clients/ligier.avif';
import logoRedbull from '../assets/clients/redbull.avif';
import logoPepsi from '../assets/clients/pepsi.png';
import logoLindt from '../assets/clients/lindt.webp';
import logoStellantis from '../assets/clients/stellantis.avif';
import logoPeroni from '../assets/clients/peroni.png';
import logoIqos from '../assets/clients/iqos.webp';
import logoFutur from '../assets/clients/futurfestival.png';
import logoKozel from '../assets/clients/kozel.png';

const FEATURED_LOGOS = [
  logoVergnano, logoTorinoFC, logoKappa, logoLigier, logoRedbull, logoPepsi,
  logoLindt, logoStellantis, logoPeroni, logoIqos, logoFutur, logoKozel,
];

const CATEGORIES = [
  'Tutti',
  ...Array.from(new Set(PROJECTS.map((p) => p.category))),
];

const SORT_OPTIONS = [
  { value: 'year-desc', label: 'Più recenti' },
  { value: 'year-asc', label: 'Più vecchi' },
  { value: 'name-asc', label: 'Nome A-Z' },
  { value: 'name-desc', label: 'Nome Z-A' },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('Tutti');
  const [sortBy, setSortBy] = useState('year-desc');
  const [search, setSearch] = useState('');
  const headerRef = useScrollReveal();
  const headingRef = useSplitText({ delay: 25 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = useMemo(() => {
    let list = activeFilter === 'Tutti'
      ? [...PROJECTS]
      : PROJECTS.filter((p) => p.category === activeFilter);

    // Search
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tag && p.tag.toLowerCase().includes(q))
      );
    }

    // Sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'year-asc':
          return parseInt(a.year, 10) - parseInt(b.year, 10);
        case 'year-desc':
          return parseInt(b.year, 10) - parseInt(a.year, 10);
        case 'name-asc':
          return a.title.localeCompare(b.title);
        case 'name-desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return list;
  }, [activeFilter, sortBy, search]);

  return (
    <article className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.header} ref={headerRef}>
            <Link to="/" className={styles.backLink} data-reveal="fade">
              ← Torna alla home
            </Link>
            <p className={styles.tag} data-reveal="fade">PORTFOLIO COMPLETO</p>
            <h1 className={styles.heading} ref={headingRef}>
              TUTTI I PROGETTI
            </h1>
            <p className={styles.subtitle} data-reveal="fade">
              {PROJECTS.length} lavori — Filtra, cerca, esplora
            </p>
          </div>
        </div>
        <div className={styles.heroTrust}>
          <div className={styles.heroTrustTrack}>
            {[...FEATURED_LOGOS, ...FEATURED_LOGOS].map((logo, i) => (
              <img key={i} src={logo} alt="" className={styles.heroTrustLogo} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>

          {/* TOOLBAR — search + sort */}
          <div className={styles.toolbar}>
            <div className={styles.searchWrap}>
              <svg
                className={styles.searchIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cerca progetto, cliente, categoria..."
                className={styles.searchInput}
              />
              {search && (
                <button
                  className={styles.searchClear}
                  onClick={() => setSearch('')}
                  aria-label="Cancella ricerca"
                >
                  ✕
                </button>
              )}
            </div>

            <div className={styles.sortWrap}>
              <span className={styles.sortLabel}>ORDINA</span>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* FILTERS */}
          <div className={styles.filters}>
            {CATEGORIES.map((cat) => {
              const count = cat === 'Tutti'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  className={`${styles.filterBtn} ${isActive ? styles.filterActive : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  <span className={styles.filterDot} />
                  <span className={styles.filterLabel}>{cat}</span>
                  <span className={styles.filterCount}>{count}</span>
                </button>
              );
            })}
          </div>

          {/* COUNTER */}
          <div className={styles.counter}>
            <span className={styles.counterNum}>{filtered.length}</span>
            <span className={styles.counterLabel}>
              {filtered.length === 1 ? 'progetto trovato' : 'progetti trovati'}
            </span>
          </div>

          {/* GRID — 2 colonne 16:9 */}
          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((project, i) => (
                <Link
                  key={project.slug || project.title}
                  to={`/progetti/${project.slug}`}
                  className={styles.card}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className={styles.cardImgWrap}>
                    <img src={project.image} alt={project.title} className={styles.cardImg} />
                  </div>
                  <div className={styles.cardOverlay} />
                  <div className={styles.cardContent}>
                    <span className={styles.cardCategory}>{project.category}</span>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <div className={styles.cardMeta}>
                      <span>{project.client}</span>
                      <span className={styles.cardDot}>•</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                  <span className={styles.cardNum}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyText}>Nessun progetto trovato.</p>
              <button
                className={styles.emptyReset}
                onClick={() => {
                  setActiveFilter('Tutti');
                  setSearch('');
                }}
              >
                Reset filtri
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaFinale />
    </article>
  );
}
