import { useState, useEffect } from 'react';
import { Paperclip } from 'lucide-react';
import { CREW_ROLES, CREW_LEVELS, CREW_CITIES } from '../data/crew';
import {
  TALENT_TYPES,
  TALENT_HAIR,
  TALENT_EYES,
  TALENT_ETHNICITY,
  TALENT_CITIES,
} from '../data/talent';
import styles from '../styles/RosterSubmitModal.module.css';

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const EMPTY_CREW = {
  name: '', email: '', phone: '', city: '',
  role: '', secondaryRoles: '', level: '', yearsExperience: '',
  dailyRate: '', languages: '', gear: '', portfolio: '',
  travel: false, bio: '', file: null, privacy: false,
};

const EMPTY_TALENT = {
  name: '', email: '', phone: '', city: '',
  type: '', age: '', height: '',
  bust: '', waist: '', hips: '', chest: '', shoe: '',
  hair: '', eyes: '', ethnicity: '',
  agency: '', languages: '', skills: '', composite: '',
  file: null, privacy: false,
};

export default function RosterSubmitModal({ isOpen, onClose, kind = 'crew' }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(kind === 'crew' ? EMPTY_CREW : EMPTY_TALENT);

  useEffect(() => {
    if (isOpen) {
      setForm(kind === 'crew' ? EMPTY_CREW : EMPTY_TALENT);
      setSubmitted(false);
    }
  }, [isOpen, kind]);

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // iOS-safe scroll lock
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const body = document.body;
      const html = document.documentElement;
      const scrollbarW = window.innerWidth - html.clientWidth;
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
      body.style.overflow = 'hidden';
      if (scrollbarW > 0) body.style.paddingRight = `${scrollbarW}px`;
      html.style.overflow = 'hidden';
      return () => {
        const restoreY = Math.abs(parseInt(body.style.top || '0', 10));
        body.style.position = '';
        body.style.top = '';
        body.style.left = '';
        body.style.right = '';
        body.style.width = '';
        body.style.overflow = '';
        body.style.paddingRight = '';
        html.style.overflow = '';
        window.scrollTo(0, restoreY);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && isOpen) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isCrew = kind === 'crew';
  const isFemale = form.type === 'Modella' || form.type === 'Attrice';

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Chiudi">✕</button>

        <div className={styles.inner}>
          {submitted ? (
            <div className={styles.success}>
              <div className={styles.successDot} />
              <h3 className={styles.successTitle}>CANDIDATURA INVIATA.</h3>
              <p className={styles.successText}>
                Grazie {form.name?.split(' ')[0] || ''}.<br />
                Il nostro {isCrew ? 'production manager' : 'casting director'} esaminerà
                il tuo profilo. Se sarai selezionato, ti contatteremo entro 7 giorni.
              </p>
              <button className={styles.successBtn} onClick={onClose}>CHIUDI</button>
            </div>
          ) : (
            <>
              <div className={styles.header}>
                <p className={styles.kicker}>
                  {isCrew ? 'CANDIDATURA / CREW' : 'CANDIDATURA / TALENT'}
                </p>
                <h2 className={styles.title}>
                  {isCrew ? 'ENTRA NEL NETWORK' : 'ENTRA NEL ROSTER'}
                </h2>
                <p className={styles.subtitle}>
                  {isCrew
                    ? 'Vagliamo ogni candidatura uno a uno. Più informazioni inserisci, più velocemente possiamo valutarti.'
                    : 'Inviaci il tuo composite. Le candidature vengono vagliate dal nostro casting director.'}
                </p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
                {/* PERSONAL */}
                <fieldset className={styles.fieldset}>
                  <legend className={styles.legend}>Dati personali</legend>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label}>NOME E COGNOME *</label>
                      <input type="text" className={styles.input} value={form.name} onChange={update('name')} required />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>EMAIL *</label>
                      <input type="email" className={styles.input} value={form.email} onChange={update('email')} required />
                    </div>
                  </div>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label}>TELEFONO</label>
                      <input type="tel" className={styles.input} value={form.phone} onChange={update('phone')} placeholder="+39 ..." />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>CITTÀ *</label>
                      <select
                        className={`${styles.select} ${form.city ? '' : styles.selectEmpty}`}
                        value={form.city}
                        onChange={update('city')}
                        required
                      >
                        <option value="" disabled>Seleziona</option>
                        {(isCrew ? CREW_CITIES : TALENT_CITIES).map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </fieldset>

                {/* PROFESSIONAL — CREW */}
                {isCrew && (
                  <fieldset className={styles.fieldset}>
                    <legend className={styles.legend}>Profilo professionale</legend>
                    <div className={styles.row}>
                      <div className={styles.field}>
                        <label className={styles.label}>RUOLO PRINCIPALE *</label>
                        <select
                          className={`${styles.select} ${form.role ? '' : styles.selectEmpty}`}
                          value={form.role}
                          onChange={update('role')}
                          required
                        >
                          <option value="" disabled>Seleziona</option>
                          {CREW_ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>LIVELLO *</label>
                        <select
                          className={`${styles.select} ${form.level ? '' : styles.selectEmpty}`}
                          value={form.level}
                          onChange={update('level')}
                          required
                        >
                          <option value="" disabled>Seleziona</option>
                          {CREW_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className={styles.row}>
                      <div className={styles.field}>
                        <label className={styles.label}>ANNI DI ESPERIENZA *</label>
                        <input type="number" min="0" max="60" className={styles.input} value={form.yearsExperience} onChange={update('yearsExperience')} required />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>DAILY RATE (€)</label>
                        <input type="text" className={styles.input} value={form.dailyRate} onChange={update('dailyRate')} placeholder="es. 500 — 800" />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>RUOLI SECONDARI</label>
                      <input type="text" className={styles.input} value={form.secondaryRoles} onChange={update('secondaryRoles')} placeholder="separati da virgola — es. Editor, Color Grading" />
                    </div>
                    <div className={styles.row}>
                      <div className={styles.field}>
                        <label className={styles.label}>LINGUE</label>
                        <input type="text" className={styles.input} value={form.languages} onChange={update('languages')} placeholder="IT, EN, FR..." />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>ATTREZZATURA PROPRIA</label>
                        <input type="text" className={styles.input} value={form.gear} onChange={update('gear')} placeholder="es. Sony FX3, DJI RS3..." />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>PORTFOLIO / SHOWREEL *</label>
                      <input type="url" className={styles.input} value={form.portfolio} onChange={update('portfolio')} placeholder="https://..." required />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>BIO / NOTE</label>
                      <textarea className={styles.textarea} rows={3} value={form.bio} onChange={update('bio')} placeholder="Raccontati in poche righe — specializzazioni, clienti, premi..." />
                    </div>
                    <label className={styles.checkRow}>
                      <input type="checkbox" className={styles.checkbox} checked={form.travel} onChange={update('travel')} />
                      <span className={styles.checkLabel}>Sono disponibile a trasferte</span>
                    </label>
                  </fieldset>
                )}

                {/* PROFESSIONAL — TALENT */}
                {!isCrew && (
                  <>
                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>Profilo</legend>
                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label className={styles.label}>TIPOLOGIA *</label>
                          <select
                            className={`${styles.select} ${form.type ? '' : styles.selectEmpty}`}
                            value={form.type}
                            onChange={update('type')}
                            required
                          >
                            <option value="" disabled>Seleziona</option>
                            {TALENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                        <div className={styles.field}>
                          <label className={styles.label}>AGENZIA</label>
                          <input type="text" className={styles.input} value={form.agency} onChange={update('agency')} placeholder="Freelance, oppure nome agenzia" />
                        </div>
                      </div>
                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label className={styles.label}>ETÀ *</label>
                          <input type="number" min="14" max="90" className={styles.input} value={form.age} onChange={update('age')} required />
                        </div>
                        <div className={styles.field}>
                          <label className={styles.label}>ALTEZZA (cm) *</label>
                          <input type="number" min="140" max="220" className={styles.input} value={form.height} onChange={update('height')} required />
                        </div>
                      </div>
                    </fieldset>

                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>Misure</legend>
                      {isFemale ? (
                        <div className={styles.row3}>
                          <div className={styles.field}>
                            <label className={styles.label}>BUSTO (cm)</label>
                            <input type="number" className={styles.input} value={form.bust} onChange={update('bust')} />
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label}>VITA (cm)</label>
                            <input type="number" className={styles.input} value={form.waist} onChange={update('waist')} />
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label}>FIANCHI (cm)</label>
                            <input type="number" className={styles.input} value={form.hips} onChange={update('hips')} />
                          </div>
                        </div>
                      ) : (
                        <div className={styles.row}>
                          <div className={styles.field}>
                            <label className={styles.label}>TORACE (cm)</label>
                            <input type="number" className={styles.input} value={form.chest} onChange={update('chest')} />
                          </div>
                          <div className={styles.field}>
                            <label className={styles.label}>VITA (cm)</label>
                            <input type="number" className={styles.input} value={form.waist} onChange={update('waist')} />
                          </div>
                        </div>
                      )}
                      <div className={styles.field}>
                        <label className={styles.label}>NUMERO DI SCARPE</label>
                        <input type="number" min="30" max="50" className={styles.input} value={form.shoe} onChange={update('shoe')} />
                      </div>
                    </fieldset>

                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>Caratteristiche</legend>
                      <div className={styles.row3}>
                        <div className={styles.field}>
                          <label className={styles.label}>CAPELLI *</label>
                          <select
                            className={`${styles.select} ${form.hair ? '' : styles.selectEmpty}`}
                            value={form.hair}
                            onChange={update('hair')}
                            required
                          >
                            <option value="" disabled>Seleziona</option>
                            {TALENT_HAIR.map((h) => <option key={h} value={h}>{h}</option>)}
                          </select>
                        </div>
                        <div className={styles.field}>
                          <label className={styles.label}>OCCHI *</label>
                          <select
                            className={`${styles.select} ${form.eyes ? '' : styles.selectEmpty}`}
                            value={form.eyes}
                            onChange={update('eyes')}
                            required
                          >
                            <option value="" disabled>Seleziona</option>
                            {TALENT_EYES.map((e) => <option key={e} value={e}>{e}</option>)}
                          </select>
                        </div>
                        <div className={styles.field}>
                          <label className={styles.label}>ETNIA *</label>
                          <select
                            className={`${styles.select} ${form.ethnicity ? '' : styles.selectEmpty}`}
                            value={form.ethnicity}
                            onChange={update('ethnicity')}
                            required
                          >
                            <option value="" disabled>Seleziona</option>
                            {TALENT_ETHNICITY.map((et) => <option key={et} value={et}>{et}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label className={styles.label}>LINGUE</label>
                          <input type="text" className={styles.input} value={form.languages} onChange={update('languages')} placeholder="IT, EN..." />
                        </div>
                        <div className={styles.field}>
                          <label className={styles.label}>SPECIALIZZAZIONI</label>
                          <input type="text" className={styles.input} value={form.skills} onChange={update('skills')} placeholder="Cinema, Sfilata, Spot..." />
                        </div>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>LINK COMPOSITE / PORTFOLIO *</label>
                        <input type="url" className={styles.input} value={form.composite} onChange={update('composite')} placeholder="https://..." required />
                      </div>
                    </fieldset>
                  </>
                )}

                {/* FILE UPLOAD */}
                <div className={styles.fileField}>
                  <label className={`${styles.fileLabel} ${form.file ? styles.fileLabelFilled : ''}`}>
                    <input
                      type="file"
                      className={styles.fileInput}
                      accept={isCrew ? '.pdf,.doc,.docx,.jpg,.png,.zip' : '.pdf,.jpg,.jpeg,.png,.zip'}
                      onChange={(e) => setForm(prev => ({ ...prev, file: e.target.files[0] || null }))}
                    />
                    <span className={styles.fileIcon} aria-hidden="true">
                      <Paperclip size={16} strokeWidth={2.2} />
                    </span>
                    <span className={styles.fileTexts}>
                      <span className={styles.filePrimary}>
                        {form.file
                          ? form.file.name
                          : isCrew
                            ? 'Allega CV o portfolio PDF (facoltativo)'
                            : 'Allega composite/polaroid (facoltativo)'}
                      </span>
                      <span className={styles.fileMeta}>
                        {form.file
                          ? formatSize(form.file.size)
                          : isCrew
                            ? 'PDF · DOC · JPG · PNG · ZIP — max 10 MB'
                            : 'PDF · JPG · PNG · ZIP — max 10 MB'}
                      </span>
                    </span>
                  </label>
                  {form.file && (
                    <button
                      type="button"
                      className={styles.fileRemove}
                      onClick={() => setForm(prev => ({ ...prev, file: null }))}
                      aria-label="Rimuovi file"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* PRIVACY + SUBMIT */}
                <div className={styles.bottom}>
                  <label className={styles.checkRow}>
                    <input type="checkbox" className={styles.checkbox} checked={form.privacy} onChange={update('privacy')} required />
                    <span className={styles.checkLabel}>
                      Accetto la <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a> e il trattamento dei dati per finalità di selezione
                    </span>
                  </label>
                </div>

                <button type="submit" className={`btn btn-primary ${styles.submit}`}>
                  INVIA CANDIDATURA
                  <span className={styles.submitArrow}>→</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
