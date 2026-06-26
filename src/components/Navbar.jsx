import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCompactNav } from '../hooks/useCompactNav';
import styles from '../styles/Navbar.module.css';

// type: 'anchor' (jumps to a section on home) | 'route' (a real page)
const NAV_LINKS = [
  { label: 'Studio', type: 'anchor', anchor: 'chi-siamo' },
  { label: 'Servizi', type: 'anchor', anchor: 'servizi' },
  { label: 'Lavori', type: 'route', to: '/progetti' },
  { label: 'Network', type: 'route', to: '/network/crew' },
  { label: 'Contatti', type: 'anchor', anchor: 'contatti' },
];

export default function Navbar({ onCtaClick }) {
  const isCompact = useCompactNav(50);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const handleAnchor = (anchor) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (isHome) {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${anchor}`);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const isLinkActive = (link) => {
    if (link.type === 'route') {
      if (link.to === '/network/crew') {
        return location.pathname.startsWith('/network/');
      }
      return location.pathname === link.to || location.pathname.startsWith(link.to + '/');
    }
    return false;
  };

  const closeMenu = () => setMenuOpen(false);

  const renderLink = (link, className) => {
    const activeClass = isLinkActive(link) ? ` ${styles.active}` : '';
    if (link.type === 'route') {
      return (
        <Link
          key={link.label}
          to={link.to}
          className={`${className}${activeClass}`}
          onClick={closeMenu}
        >
          {link.label}
        </Link>
      );
    }
    return (
      <a
        key={link.label}
        href={`/#${link.anchor}`}
        className={`${className}${activeClass}`}
        onClick={handleAnchor(link.anchor)}
      >
        {link.label}
      </a>
    );
  };

  return (
    <>
      <nav className={`${styles.navbar} ${isCompact ? styles.compact : ''}`}>
        <div className={styles.inner}>
          <a href="/" className={styles.logo} onClick={handleLogoClick} aria-label="REACTIVEDOTS">
            <img
              src="https://cdn.prod.website-files.com/69d65af6d3c51d048e0242b5/69ddf6179b7447c24c5f4224_rd-logo.gif"
              alt="REACTIVEDOTS"
              className={styles.logoImg}
            />
          </a>

          <div className={styles.desktopLinks}>
            {NAV_LINKS.map((link) => renderLink(link, styles.navLink))}
            <button className={`btn btn-primary ${styles.navBtn}`} onClick={onCtaClick}>
              Start a project
            </button>
          </div>

          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`${styles.mobileOverlay} ${menuOpen ? styles.open : ''}`}>
        {NAV_LINKS.map((link) => renderLink(link, styles.mobileLink))}
        <div className={styles.mobileCta}>
          <button
            className="btn btn-primary"
            onClick={() => {
              closeMenu();
              onCtaClick && onCtaClick();
            }}
          >
            Start a project
          </button>
        </div>
      </div>
    </>
  );
}
