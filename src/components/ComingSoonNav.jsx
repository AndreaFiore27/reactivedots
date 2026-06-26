import styles from '../styles/ComingSoonNav.module.css';

// REACTIVEDOTS animated wordmark (same asset as the site navbar).
const LOGO_GIF =
  'https://cdn.prod.website-files.com/69d65af6d3c51d048e0242b5/69ddf6179b7447c24c5f4224_rd-logo.gif';

/**
 * ComingSoonNav — a placeholder navbar for the coming-soon page. It looks like a
 * real nav (glass bar) but is intentionally inert: nothing here navigates. The
 * logo sits left, a status tag right; the real navigation ships at launch.
 */
export default function ComingSoonNav() {
  return (
    <nav className={styles.nav} aria-label="Coming soon">
      <div className={styles.inner}>
        <span className={styles.brand} aria-label="REACTIVEDOTS">
          <img src={LOGO_GIF} alt="REACTIVEDOTS" className={styles.logoImg} />
        </span>

        <span className={styles.tag}>
          <span className={styles.tagDot} aria-hidden="true" />
          Coming soon
        </span>
      </div>
    </nav>
  );
}
