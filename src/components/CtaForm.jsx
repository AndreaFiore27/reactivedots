import { useState } from 'react';
import DotBackground from './DotBackground';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from '../styles/CtaForm.module.css';

const PROJECT_TYPES = [
  'Campaign Films', 'Branded Content', 'Photography',
  'AI Production', 'Motion', 'Events & Live', 'Altro',
];

export default function CtaForm() {
  const headerRef = useScrollReveal();
  const formRef = useScrollReveal({ threshold: 0.05 });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', company: '', projectType: '', message: '', privacy: false,
  });

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contatti" className={styles.section}>
      <DotBackground />
      <div className={styles.glow} />

      <div className={styles.inner}>
        {/* Headline zone — left aligned */}
        <div className={styles.headline} ref={headerRef}>
          <p className={styles.tag} data-reveal>YOUR NEXT PROJECT</p>
          <h2 className={styles.heading} data-reveal>
            <span className={styles.line1}>DON'T JUST</span>
            <span className={styles.line2}>THINK IT.</span>
          </h2>
          <div className={styles.ghost} data-reveal="fade">BRIEF IT.</div>
          <p className={styles.desc} data-reveal="fade">
            Hai un progetto, un brief, o anche solo un'idea?<br />
            Compila il form — ti ricontatteremo entro 48 ore.
          </p>
        </div>

        {/* Form grid */}
        <div className={styles.formZone} ref={formRef}>
          <div className={styles.formMeta}>
            <div className={styles.recDot} />
            <span className={styles.stepLabel}>01 / 01</span>
          </div>

          {submitted ? (
            <div className={styles.success} data-reveal="scale">
              <div className={styles.successDot} />
              <h3 className={styles.successTitle}>GRAZIE.</h3>
              <p className={styles.successText}>
                Ti ricontatteremo entro 48 ore con pensieri concreti.
              </p>
            </div>
          ) : (
            <form className={styles.grid} onSubmit={handleSubmit} data-reveal="fade">
              <div className={styles.cell}>
                <label className={styles.label}>NOME *</label>
                <input type="text" className={styles.input} placeholder="Il tuo nome" value={form.name} onChange={update('name')} required />
              </div>
              <div className={styles.cell}>
                <label className={styles.label}>EMAIL *</label>
                <input type="email" className={styles.input} placeholder="email@azienda.com" value={form.email} onChange={update('email')} required />
              </div>
              <div className={styles.cell}>
                <label className={styles.label}>AZIENDA</label>
                <input type="text" className={styles.input} placeholder="Brand o agenzia" value={form.company} onChange={update('company')} />
              </div>
              <div className={styles.cell}>
                <label className={styles.label}>PROGETTO *</label>
                <select className={styles.select} value={form.projectType} onChange={update('projectType')} required>
                  <option value="" disabled>Seleziona tipo</option>
                  {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className={`${styles.cell} ${styles.cellWide}`}>
                <label className={styles.label}>BRIEF *</label>
                <textarea className={styles.textarea} placeholder="Raccontaci il progetto" rows={4} value={form.message} onChange={update('message')} required />
              </div>
              <div className={`${styles.cell} ${styles.cellCheck}`}>
                <label className={styles.checkRow}>
                  <input type="checkbox" className={styles.checkbox} checked={form.privacy} onChange={update('privacy')} required />
                  <span className={styles.checkLabel}>Accetto la <a href="#">Privacy Policy</a></span>
                </label>
              </div>
              <button type="submit" className={styles.submit}>INVIA IL BRIEF →</button>
            </form>
          )}

          <div className={styles.terminus} />
        </div>
      </div>
    </section>
  );
}
