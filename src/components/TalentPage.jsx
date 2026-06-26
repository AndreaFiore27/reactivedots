import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSplitText } from '../hooks/useSplitText';
import TALENT, {
  TALENT_TYPES,
  TALENT_HAIR,
  TALENT_EYES,
  TALENT_ETHNICITY,
  TALENT_CITIES,
  AGE_BUCKETS,
} from '../data/talent';
import RosterSubmitModal from './RosterSubmitModal';
import NetworkTabs from './NetworkTabs';
import {
  FilterBar,
  FilterDropdown,
  FilterSearch,
} from './RosterFilters';
import CtaFinale from './CtaFinale';
import styles from '../styles/TalentPage.module.css';

const HEIGHT_BUCKETS = [
  { label: '< 165', min: 0, max: 164 },
  { label: '165 — 174', min: 165, max: 174 },
  { label: '175 — 184', min: 175, max: 184 },
  { label: '185+', min: 185, max: 250 },
];

export default function TalentPage() {
  const [activeType, setActiveType] = useState('Tutti');
  const [ageBucket, setAgeBucket] = useState('Tutte');
  const [heightBucket, setHeightBucket] = useState('Tutte');
  const [hair, setHair] = useState('Tutti');
  const [eyes, setEyes] = useState('Tutti');
  const [ethnicity, setEthnicity] = useState('Tutte');
  const [city, setCity] = useState('Tutte');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const headerRef = useScrollReveal();
  const headingRef = useSplitText({ delay: 25 });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    if (selected) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [selected]);

  const filtered = useMemo(() => {
    let list = [...TALENT];
    if (activeType !== 'Tutti') list = list.filter((t) => t.type === activeType);
    if (ageBucket !== 'Tutte') {
      const b = AGE_BUCKETS.find((x) => x.label === ageBucket);
      if (b) list = list.filter((t) => t.age >= b.min && t.age <= b.max);
    }
    if (heightBucket !== 'Tutte') {
      const b = HEIGHT_BUCKETS.find((x) => x.label === heightBucket);
      if (b) list = list.filter((t) => t.height >= b.min && t.height <= b.max);
    }
    if (hair !== 'Tutti') list = list.filter((t) => t.hair === hair);
    if (eyes !== 'Tutti') list = list.filter((t) => t.eyes === eyes);
    if (ethnicity !== 'Tutte') list = list.filter((t) => t.ethnicity === ethnicity);
    if (city !== 'Tutte') list = list.filter((t) => t.city === city);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.type.toLowerCase().includes(q) ||
          (t.agency || '').toLowerCase().includes(q) ||
          (t.skills || []).some((s) => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeType, ageBucket, heightBucket, hair, eyes, ethnicity, city, search]);

  const resetFilters = () => {
    setActiveType('Tutti');
    setAgeBucket('Tutte');
    setHeightBucket('Tutte');
    setHair('Tutti');
    setEyes('Tutti');
    setEthnicity('Tutte');
    setCity('Tutte');
    setSearch('');
  };

  const activeCount =
    (activeType !== 'Tutti' ? 1 : 0) +
    (ageBucket !== 'Tutte' ? 1 : 0) +
    (heightBucket !== 'Tutte' ? 1 : 0) +
    (hair !== 'Tutti' ? 1 : 0) +
    (eyes !== 'Tutti' ? 1 : 0) +
    (ethnicity !== 'Tutte' ? 1 : 0) +
    (city !== 'Tutte' ? 1 : 0) +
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
            <p className={styles.tag} data-reveal="fade">NETWORK / TALENT</p>
            <h1 className={styles.heading} ref={headingRef}>
              TALENT ROSTER
            </h1>
            <p className={styles.subtitle} data-reveal="fade">
              Modelle, modelli, attori, attrici. Filtra per caratteristiche estetiche
              e fisiche. Casting selezionato dal nostro talent director.
            </p>
            <NetworkTabs />
            <div className={styles.heroActions} data-reveal="fade">
              <button className={`btn btn-primary ${styles.heroCta}`} onClick={() => setModalOpen(true)}>
                Candidati come talent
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
              placeholder="Cerca nome, agenzia, skill..."
            />
            <FilterDropdown
              id="type"
              label="Tipologia"
              defaultLabel="Tutti"
              active={activeType}
              onChange={setActiveType}
              options={['Tutti', ...TALENT_TYPES]}
              counter={(opt) =>
                opt === 'Tutti' ? TALENT.length : TALENT.filter((t) => t.type === opt).length
              }
            />
            <FilterDropdown
              id="age"
              label="Età"
              defaultLabel="Tutte"
              active={ageBucket}
              onChange={setAgeBucket}
              options={['Tutte', ...AGE_BUCKETS.map((b) => b.label)]}
            />
            <FilterDropdown
              id="height"
              label="Altezza"
              defaultLabel="Tutte"
              active={heightBucket}
              onChange={setHeightBucket}
              options={['Tutte', ...HEIGHT_BUCKETS.map((b) => b.label)]}
            />
            <FilterDropdown
              id="hair"
              label="Capelli"
              defaultLabel="Tutti"
              active={hair}
              onChange={setHair}
              options={['Tutti', ...TALENT_HAIR]}
            />
            <FilterDropdown
              id="eyes"
              label="Occhi"
              defaultLabel="Tutti"
              active={eyes}
              onChange={setEyes}
              options={['Tutti', ...TALENT_EYES]}
            />
            <FilterDropdown
              id="ethnicity"
              label="Etnia"
              defaultLabel="Tutte"
              active={ethnicity}
              onChange={setEthnicity}
              options={['Tutte', ...TALENT_ETHNICITY]}
            />
            <FilterDropdown
              id="city"
              label="Città"
              defaultLabel="Tutte"
              active={city}
              onChange={setCity}
              options={['Tutte', ...TALENT_CITIES]}
            />
          </FilterBar>

          <div className={styles.counter}>
            <span className={styles.counterNum}>{filtered.length}</span>
            <span className={styles.counterLabel}>
              {filtered.length === 1 ? 'talent trovato' : 'talent trovati'}
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  className={styles.card}
                  onClick={() => setSelected(t)}
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className={styles.cardImgWrap}>
                    <img src={t.image} alt={t.name} className={styles.cardImg} loading="lazy" />
                  </div>
                  <div className={styles.cardOverlay} />
                  <span className={styles.cardNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.cardType}>{t.type}</span>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardName}>{t.name}</h3>
                    <div className={styles.cardStats}>
                      <span>{t.height} cm</span>
                      <span className={styles.cardDot}>•</span>
                      <span>{t.age}y</span>
                      <span className={styles.cardDot}>•</span>
                      <span>{t.city}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyText}>Nessun talent corrisponde a questi criteri.</p>
              <button className={styles.emptyReset} onClick={resetFilters}>Reset filtri</button>
            </div>
          )}

          <div className={styles.bottomCta}>
            <div>
              <h3 className={styles.bottomTitle}>
                Sei un talent?<br />
                <em>Entra nel roster.</em>
              </h3>
              <p className={styles.bottomSub}>
                Inviaci composite, polaroid e misure. Il nostro casting director vaglia
                le candidature una a una. Niente form anonimi.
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
        kind="talent"
      />

      {selected && (
        <TalentDetailModal talent={selected} onClose={() => setSelected(null)} />
      )}
    </article>
  );
}

function TalentDetailModal({ talent, onClose }) {
  return (
    <div className={styles.detailBackdrop} onClick={onClose}>
      <div className={styles.detail} onClick={(e) => e.stopPropagation()}>
        <button className={styles.detailClose} onClick={onClose} aria-label="Chiudi">×</button>
        <div className={styles.detailGrid}>
          <div className={styles.detailImgCol}>
            <img src={talent.image} alt={talent.name} className={styles.detailImg} />
            {(talent.composite || []).length > 0 && (
              <div className={styles.detailComposite}>
                {talent.composite.map((src, i) => (
                  <img key={i} src={src} alt="" className={styles.detailCompositeImg} />
                ))}
              </div>
            )}
          </div>
          <div className={styles.detailInfo}>
            <span className={styles.detailKicker}>{talent.type}</span>
            <h3 className={styles.detailName}>{talent.name}</h3>
            <p className={styles.detailAgency}>{talent.agency}</p>

            <div className={styles.statsGrid}>
              <Stat label="Età" value={`${talent.age} anni`} />
              <Stat label="Altezza" value={`${talent.height} cm`} />
              {talent.measurements?.bust && (
                <Stat label="Busto" value={`${talent.measurements.bust} cm`} />
              )}
              {talent.measurements?.chest && (
                <Stat label="Torace" value={`${talent.measurements.chest} cm`} />
              )}
              {talent.measurements?.waist && (
                <Stat label="Vita" value={`${talent.measurements.waist} cm`} />
              )}
              {talent.measurements?.hips && (
                <Stat label="Fianchi" value={`${talent.measurements.hips} cm`} />
              )}
              <Stat label="Capelli" value={talent.hair} />
              <Stat label="Occhi" value={talent.eyes} />
              <Stat label="Scarpe" value={`${talent.shoe}`} />
              <Stat label="Città" value={talent.city} />
              <Stat label="Lingue" value={talent.languages.join(', ')} />
              <Stat label="Etnia" value={talent.ethnicity} />
            </div>

            <div className={styles.detailSkills}>
              <span className={styles.detailSkillsLabel}>Specializzazioni</span>
              <div className={styles.detailSkillsList}>
                {talent.skills.map((s) => (
                  <span key={s} className={styles.detailSkill}>{s}</span>
                ))}
              </div>
            </div>

            <button className={`btn btn-primary ${styles.detailCta}`} onClick={onClose}>
              Richiedi per progetto →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
    </div>
  );
}
