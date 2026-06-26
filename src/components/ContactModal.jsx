import { useState, useEffect } from 'react';
import { Paperclip } from 'lucide-react';
import styles from '../styles/ContactModal.module.css';

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const PROJECT_TYPES = [
  'Campaign Films', 'Branded Content', 'Photography',
  'AI Production', 'Motion', 'Events & Live', 'Altro',
];

export default function ContactModal({ isOpen, onClose, prefilledService }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', company: '', projectType: '', message: '', file: null, privacy: false,
  });

  // Pre-fill projectType when modal opens with a service context
  useEffect(() => {
    if (isOpen && prefilledService) {
      setForm((prev) => ({ ...prev, projectType: prefilledService }));
    }
  }, [isOpen, prefilledService]);

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Lock background scroll when open — iOS-safe (position: fixed pattern)
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const body = document.body;
      const html = document.documentElement;
      // Preserve scrollbar width to avoid layout shift on desktop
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
    } else {
      // Reset form state on close
      setSubmitted(false);
      setForm({ name: '', email: '', company: '', projectType: '', message: '', file: null, privacy: false });
    }
  }, [isOpen]);

  // Close on escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Chiudi">✕</button>

        <div className={styles.inner}>
          {submitted ? (
            <div className={styles.success}>
              <div className={styles.successDot} />
              <h3 className={styles.successTitle}>GRAZIE.</h3>
              <p className={styles.successText}>
                Abbiamo ricevuto il tuo brief.<br />
                Ti ricontatteremo entro 48 ore con pensieri concreti.
              </p>
              <button className={styles.successBtn} onClick={onClose}>CHIUDI</button>
            </div>
          ) : (
            <>
              <div className={styles.header}>
                <h2 className={styles.title}>START A PROJECT</h2>
                <p className={styles.subtitle}>Compila il brief — ti ricontatteremo entro 48 ore.</p>
                {prefilledService && (
                  <div className={styles.contextBadge}>
                    <span className={styles.contextDot}></span>
                    <span>Stai richiedendo: <strong>{prefilledService}</strong></span>
                  </div>
                )}
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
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
                    <label className={styles.label}>AZIENDA / BRAND</label>
                    <input type="text" className={styles.input} value={form.company} onChange={update('company')} />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>TIPO DI PROGETTO *</label>
                    <select
                      className={`${styles.select} ${form.projectType ? '' : styles.selectEmpty}`}
                      value={form.projectType}
                      onChange={update('projectType')}
                      required
                    >
                      <option value="" disabled>Seleziona</option>
                      {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>RACCONTACI IL PROGETTO *</label>
                  <textarea className={styles.textarea} rows={4} value={form.message} onChange={update('message')} required />
                </div>
                <div className={styles.fileField}>
                  <label className={`${styles.fileLabel} ${form.file ? styles.fileLabelFilled : ''}`}>
                    <input
                      type="file"
                      className={styles.fileInput}
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.png,.zip"
                      onChange={(e) => setForm(prev => ({ ...prev, file: e.target.files[0] || null }))}
                    />
                    <span className={styles.fileIcon} aria-hidden="true">
                      <Paperclip size={16} strokeWidth={2.2} />
                    </span>
                    <span className={styles.fileTexts}>
                      <span className={styles.filePrimary}>
                        {form.file ? form.file.name : 'Allega un file (facoltativo)'}
                      </span>
                      <span className={styles.fileMeta}>
                        {form.file
                          ? formatSize(form.file.size)
                          : 'PDF · DOC · PPT · JPG · PNG · ZIP — max 10 MB'}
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
                <div className={styles.bottom}>
                  <label className={styles.checkRow}>
                    <input type="checkbox" className={styles.checkbox} checked={form.privacy} onChange={update('privacy')} required />
                    <span className={styles.checkLabel}>Accetto la <a href="#">Privacy Policy</a></span>
                  </label>
                </div>
                <button type="submit" className={`btn btn-primary ${styles.submit}`}>
                  INVIA IL BRIEF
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
