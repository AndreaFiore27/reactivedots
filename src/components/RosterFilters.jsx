import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import styles from '../styles/RosterFilters.module.css';

const FilterCtx = createContext(null);

export function FilterBar({ children, onReset, hasActive, activeCount = 0 }) {
  const [openId, setOpenId] = useState(null);
  const close = useCallback(() => setOpenId(null), []);
  return (
    <FilterCtx.Provider value={{ openId, setOpenId, close }}>
      <div className={styles.bar}>
        <span className={styles.barLabel}>FILTRI</span>
        <div className={styles.chips}>{children}</div>
        <div className={styles.barRight}>
          {hasActive && (
            <button type="button" className={styles.reset} onClick={onReset}>
              <span>Reset</span>
              {activeCount > 0 && <span className={styles.resetCount}>{activeCount}</span>}
            </button>
          )}
        </div>
      </div>
    </FilterCtx.Provider>
  );
}

export function FilterDropdown({
  id,
  label,
  options,
  active,
  onChange,
  defaultLabel,
  counter,
}) {
  const ctx = useContext(FilterCtx);
  const isOpen = ctx?.openId === id;
  const isActive = active !== defaultLabel;
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) ctx.close();
    };
    const onKey = (e) => { if (e.key === 'Escape') ctx.close(); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, ctx]);

  return (
    <div ref={ref} className={styles.dropdown}>
      <button
        type="button"
        className={`${styles.trigger} ${isActive ? styles.triggerActive : ''} ${isOpen ? styles.triggerOpen : ''}`}
        onClick={() => ctx.setOpenId(isOpen ? null : id)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={styles.triggerDot} />
        <span className={styles.triggerLabel}>{label}</span>
        {isActive && (
          <>
            <span className={styles.triggerSep}>·</span>
            <span className={styles.triggerValue}>{active}</span>
          </>
        )}
        <svg className={styles.triggerArrow} width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div className={styles.menu} role="listbox">
          <div className={styles.menuInner}>
            {options.map((opt) => {
              const isSelected = opt === active;
              const count = counter ? counter(opt) : null;
              return (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`${styles.option} ${isSelected ? styles.optionActive : ''}`}
                  onClick={() => { onChange(opt); ctx.close(); }}
                >
                  <span className={styles.optionDot} />
                  <span className={styles.optionLabel}>{opt}</span>
                  {count !== null && count !== undefined && (
                    <span className={styles.optionCount}>{count}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function FilterToggle({ checked, onChange, children }) {
  return (
    <label className={styles.toggle}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={styles.toggleBox} />
      <span className={styles.toggleLabel}>{children}</span>
    </label>
  );
}

export function FilterSearch({ value, onChange, placeholder }) {
  return (
    <div className={styles.searchWrap}>
      <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={styles.searchInput}
      />
      {value && (
        <button
          type="button"
          className={styles.searchClear}
          onClick={() => onChange('')}
          aria-label="Cancella ricerca"
        >
          ✕
        </button>
      )}
    </div>
  );
}
