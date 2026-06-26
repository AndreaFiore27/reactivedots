import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import CREW, { CREW_ROLES, CREW_LEVELS, CREW_CITIES } from '../data/crew';
import RosterSubmitModal from './RosterSubmitModal';
import NetworkTabs from './NetworkTabs';
import {
  FilterBar,
  FilterDropdown,
  FilterToggle,
  FilterSearch,
} from './RosterFilters';
import CtaFinale from './CtaFinale';
import styles from '../styles/CrewPage.module.css';

const SORT_OPTIONS = [
  { value: 'exp-desc', label: 'Più esperti' },
  { value: 'exp-asc', label: 'Junior first' },
  { value: 'name-asc', label: 'Nome A-Z' },
];

const SORT_LABEL = (v) => SORT_OPTIONS.find((o) => o.value === v)?.label || 'Più esperti';

export default function CrewPage() {
  const [activeRole, setActiveRole] = useState('Tutti');
  const [activeLevel, setActiveLevel] = useState('Tutti');
  const [activeCity, setActiveCity] = useState('Tutte');
  const [travelOnly, setTravelOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('exp-desc');
  const [modalOpen, setModalOpen] = useState(false);

  const headerRef = useScrollReveal();
  const headingRef = useSplitText({ delay: 25 });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const filtered = useMemo(() => {
    let list = [...CREW];
    if (activeRole !== 'Tutti') {
      list = list.filter((c) => c.role === activeRole || c.secondaryRoles?.includes(activeRole));
    }
    if (activeLevel !== 'Tutti') list = list.filter((c) => c.level === activeLevel);
    if (activeCity !== 'Tutte') list = list.filter((c) => c.city === activeCity);
    if (travelOnly) list = list.filter((c) => c.travel);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.role.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          (c.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    list.sort((a, b) => {
      switch (sortBy) {
        case 'exp-asc': return a.yearsExperience - b.yearsExperience;
        case 'exp-desc': return b.yearsExperience - a.yearsExperience;
        case 'name-asc': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });
    return list;
  }, [activeRole, activeLevel, activeCity, travelOnly, search, sortBy]);

  const resetFilters = () => {
    setActiveRole('Tutti');
    setActiveLevel('Tutti');
    setActiveCity('Tutte');
    setTravelOnly(false);
    setSearch('');
  };

  const activeCount =
    (activeRole !== 'Tutti' ? 1 : 0) +
    (activeLevel !== 'Tutti' ? 1 : 0) +
    (activeCity !== 'Tutte' ? 1 : 0) +
    (travelOnly ? 1 : 0) +
    (search ? 1 : 0);

  return (
    <article className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner} ref={headerRef}>
          <Link to="/" className={styles.backLink} data-reveal="fade">
            <span className={styles.backArrow} aria-hidden="true">←</span>
            Torna alla home
          </Link>
          <div className={styles.header}>
            <p className={styles.tag} data-reveal="fade">NETWORK / CREW</p>
            <h1 className={styles.heading} ref={headingRef}>
              IL NOSTRO CREW
            </h1>
            <p className={styles.subtitle} data-reveal="fade">
              Fotografi, videomaker, registi, editor. Tutti vagliati uno a uno.
              Il network che fa funzionare la casa di produzione.
            </p>
            <NetworkTabs />
            <div className={styles.heroActions} data-reveal="fade">
              <button className={`btn btn-primary ${styles.heroCta}`} onClick={() => setModalOpen(true)}>
                Candidati al network
              </button>
            </div>
            <a className={styles.scrollCue} href="#roster" data-reveal="fade">
              <span>Esplora il roster</span>
              <span className={styles.scrollChevron} aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section id="roster" className={styles.section}>
        <div className={styles.inner}>
          <FilterBar
            onReset={resetFilters}
            hasActive={activeCount > 0}
            activeCount={activeCount}
          >
            <FilterSearch
              value={search}
              onChange={setSearch}
              placeholder="Cerca nome, ruolo, città..."
            />
            <FilterDropdown
              id="role"
              label="Ruolo"
              defaultLabel="Tutti"
              active={activeRole}
              onChange={setActiveRole}
              options={['Tutti', ...CREW_ROLES]}
              counter={(opt) =>
                opt === 'Tutti'
                  ? CREW.length
                  : CREW.filter((c) => c.role === opt || c.secondaryRoles?.includes(opt)).length
              }
            />
            <FilterDropdown
              id="level"
              label="Livello"
              defaultLabel="Tutti"
              active={activeLevel}
              onChange={setActiveLevel}
              options={['Tutti', ...CREW_LEVELS]}
              counter={(opt) =>
                opt === 'Tutti' ? CREW.length : CREW.filter((c) => c.level === opt).length
              }
            />
            <FilterDropdown
              id="city"
              label="Città"
              defaultLabel="Tutte"
              active={activeCity}
              onChange={setActiveCity}
              options={['Tutte', ...CREW_CITIES]}
              counter={(opt) =>
                opt === 'Tutte' ? CREW.length : CREW.filter((c) => c.city === opt).length
              }
            />
            <FilterToggle checked={travelOnly} onChange={setTravelOnly}>
              Trasferte
            </FilterToggle>
            <FilterDropdown
              id="sort"
              label="Ordina"
              defaultLabel=""
              active={SORT_LABEL(sortBy)}
              onChange={(label) => {
                const opt = SORT_OPTIONS.find((o) => o.label === label);
                if (opt) setSortBy(opt.value);
              }}
              options={SORT_OPTIONS.map((o) => o.label)}
            />
          </FilterBar>

          <div className={styles.counter}>
            <span className={styles.counterNum}>{filtered.length}</span>
            <span className={styles.counterLabel}>
              {filtered.length === 1 ? 'professionista trovato' : 'professionisti trovati'}
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((c, i) => (
                <article
                  key={c.id}
                  className={styles.card}
                  style={{ animationDelay: `${i * 0.04}s` }}
                  onClick={() => setModalOpen(true)}
                >
                  <div className={styles.cardImgWrap}>
                    <img src={c.image} alt={c.name} className={styles.cardImg} loading="lazy" />
                  </div>
                  <div className={styles.cardOverlay} />
                  <span className={styles.cardNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`${styles.cardLevel} ${c.level === 'Senior' ? styles.cardLevelSenior : ''}`}>
                    {c.level}
                  </span>
                  <div className={styles.cardContent}>
                    <span className={styles.cardRole}>{c.role}</span>
                    <h3 className={styles.cardName}>{c.name}</h3>
                    <div className={styles.cardMeta}>
                      <span>{c.city}</span>
                      <span className={styles.cardMetaDot}>•</span>
                      <span>{c.yearsExperience}y exp.</span>
                      {c.travel && (<>
                        <span className={styles.cardMetaDot}>•</span>
                        <span>Trasferte</span>
                      </>)}
                    </div>
                    <span className={styles.cardCue}>Vedi profilo →</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyText}>Nessun professionista con questi filtri.</p>
              <button className={styles.emptyReset} onClick={resetFilters}>Reset filtri</button>
            </div>
          )}

          <div className={styles.bottomCta}>
            <div>
              <h3 className={styles.bottomTitle}>
                Pensi di fare al caso nostro?<br />
                <em>Candidati.</em>
              </h3>
              <p className={styles.bottomSub}>
                Vagliamo ogni profilo uno a uno. Cerchiamo persone con visione, mestiere
                e voglia di lavorare su progetti seri. Niente di meno.
              </p>
            </div>
            <div className={styles.bottomActions}>
              <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
                Invia candidatura →
              </button>
              <span className={styles.bottomMeta}>Risposta entro 7 giorni</span>
            </div>
          </div>
        </div>
      </section>

      <CtaFinale />

      <RosterSubmitModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        kind="crew"
      />
    </article>
  );
}
