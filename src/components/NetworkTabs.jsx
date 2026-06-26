import { NavLink } from 'react-router-dom';
import CREW from '../data/crew';
import TALENT from '../data/talent';
import styles from '../styles/NetworkTabs.module.css';

const TABS = [
  { label: 'Crew', to: '/network/crew', count: CREW.length },
  { label: 'Talent', to: '/network/talent', count: TALENT.length },
];

export default function NetworkTabs() {
  return (
    <nav className={styles.tabs} aria-label="Sezioni network">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.active : ''}`
          }
        >
          <span className={styles.dot} />
          <span className={styles.label}>{tab.label}</span>
          <span className={styles.count}>{tab.count}</span>
        </NavLink>
      ))}
    </nav>
  );
}
