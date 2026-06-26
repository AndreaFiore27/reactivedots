import { ArrowUpRight } from 'lucide-react';
import styles from '../styles/Footer.module.css';

const baseIconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Instagram({ size = 16, strokeWidth = 1.8, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={strokeWidth} {...baseIconProps} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Linkedin({ size = 16, strokeWidth = 1.8, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={strokeWidth} {...baseIconProps} {...rest}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Youtube({ size = 16, strokeWidth = 1.8, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={strokeWidth} {...baseIconProps} {...rest}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

const SERVICES = [
  { label: 'Commercials & Campaign Films', href: '#servizi' },
  { label: 'Branded Content & Corporate', href: '#servizi' },
  { label: 'Photography & Photo Editing', href: '#servizi' },
  { label: 'AI-Augmented Production', href: '#servizi' },
  { label: 'Social Prod. & Content Systems', href: '#servizi' },
  { label: 'Graphic & Motion Graphic', href: '#servizi' },
  { label: 'Events & Live Production', href: '#servizi' },
  { label: 'Documentary & Long Form', href: '#servizi' },
  { label: 'Podcast & Audio Production', href: '#servizi' },
];

const STUDIO_LINKS = [
  { label: 'Studio', href: '#chi-siamo' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Lavori', href: '/progetti' },
  { label: 'Processo', href: '#processo' },
  { label: 'Contatti', href: '#contatti' },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/reactivedots', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/reactivedots', Icon: Linkedin },
  { label: 'Vimeo', href: 'https://vimeo.com/reactivedots', Icon: VimeoIcon },
  { label: 'YouTube', href: 'https://youtube.com/@reactivedots', Icon: Youtube },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Cookie Policy', href: '#' },
  { label: 'Termini & Condizioni', href: '#' },
];

function VimeoIcon({ size = 16, strokeWidth = 1.8, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 7.5c-.1 2-1.5 4.7-4.2 8.1-2.8 3.6-5.2 5.4-7.2 5.4-1.2 0-2.2-1.1-3-3.4-.6-2-1.1-4-1.7-6-.6-2.3-1.3-3.4-2-3.4-.2 0-.7.3-1.6.8L2 7.2c1-.9 2-1.8 3-2.7 1.4-1.2 2.4-1.8 3.1-1.9 1.6-.2 2.6.9 3 3.4.4 2.7.7 4.3.9 5 .6 2 1.2 3 1.8 3 .5 0 1.3-.8 2.4-2.4 1.1-1.5 1.6-2.7 1.7-3.5.1-1.1-.4-1.7-1.4-1.7-.5 0-1 .1-1.5.3 1-3.4 3-5 5.9-5 2.1.1 3.1 1.6 3.1 4.3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      {/* RED DOT MARKER */}
      <div className={styles.markerLine} aria-hidden="true">
        <span className={styles.markerDot} />
        <span className={styles.markerText}>EST. 2025 — TORINO, ITALIA</span>
        <span className={styles.markerDot} />
      </div>

      <div className={styles.inner}>
        {/* COLUMNS */}
        <div className={styles.columns}>
          <div className={`${styles.column} ${styles.colServices}`}>
            <h4 className={styles.columnTitle}>Servizi</h4>
            <div className={styles.servicesGrid}>
              {SERVICES.map((s) => (
                <a key={s.label} href={s.href} className={styles.columnLink}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className={`${styles.column} ${styles.colStudio}`}>
            <h4 className={styles.columnTitle}>Studio</h4>
            {STUDIO_LINKS.map((link) => (
              <a key={link.label} href={link.href} className={styles.columnLink}>
                {link.label}
              </a>
            ))}
          </div>

          <div className={`${styles.column} ${styles.colContacts}`}>
            <h4 className={styles.columnTitle}>Contatti</h4>

            <div className={styles.contactList}>
              <a href="tel:+390110240725" className={styles.contactItem}>
                <span className={styles.contactLabel}>Tel</span>
                <span className={styles.contactValue}>+39 011 0240725</span>
              </a>
              <a href="mailto:hello@reactivedots.com" className={styles.contactItem}>
                <span className={styles.contactLabel}>Email</span>
                <span className={styles.contactValue}>hello@reactivedots.com</span>
              </a>
              <a
                href="https://www.google.com/maps?q=Via+Tetti+Valfrè+1,+Orbassano,+Torino"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactItem}
              >
                <span className={styles.contactLabel}>Studio</span>
                <span className={styles.contactValue}>
                  Via Tetti Valfrè 1
                  <br />
                  10043 Orbassano, Torino
                </span>
              </a>
            </div>

            <a href="#contatti" className={styles.contactLink}>
              <span>Start a project</span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>

            <div className={styles.socials} aria-label="Social">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label={label}
                >
                  <Icon size={16} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM — Simpol legal */}
        <div className={styles.bottom}>
          <div className={styles.bottomLegal}>
            <span className={styles.legalCo}>© 2024 Simpol S.r.l.</span>
            <span className={styles.legalSep}>|</span>
            <span className={styles.legalLine}>Agenzia di Comunicazione · Torino, Italia</span>
            <span className={styles.legalSep}>|</span>
            <a href="mailto:info@simpolagency.com" className={styles.legalLink}>info@simpolagency.com</a>
            <span className={styles.legalSep}>|</span>
            <a href="tel:+390110240725" className={styles.legalLink}>+39 011 0240725</a>
            <span className={styles.legalSep}>|</span>
            <span className={styles.legalLine}>P. IVA 12217550016</span>
            <span className={styles.legalSep}>|</span>
            <span className={styles.legalLine}>CS € 10.000</span>
          </div>

          <div className={styles.bottomBar}>
            <div className={styles.bottomLinks}>
              {LEGAL_LINKS.map((l, i) => (
                <span key={l.label}>
                  <a href={l.href} className={styles.bottomLink}>{l.label}</a>
                  {i < LEGAL_LINKS.length - 1 && <span className={styles.bottomDot}>·</span>}
                </span>
              ))}
            </div>
            <a href="#top" className={styles.toTop}>
              Torna su
              <span className={styles.toTopArrow}>↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
