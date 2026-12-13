import { useState, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import styles from './FooterLanguageSelect.module.css';

export function FooterLanguageSelect() {
  const { t, locale, localeMeta, locales, switchLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  useGSAP(
    () => {
      if (!open || !menuRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        menuRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' }
      );
      const items = menuRef.current.querySelectorAll('[data-lang-opt]');
      gsap.fromTo(
        items,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.28, stagger: 0.015, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [open] }
  );

  const coreLocales = locales.filter((l) => l.phase === 1);
  const phaseTwoLocales = locales.filter((l) => l.phase === 2);

  const handleSelect = (code) => {
    setOpen(false);
    switchLocale(code);
  };

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`${styles.trigger} ${open ? styles.triggerOpen : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.languageLabel')}
      >
        <span className={styles.globeIcon} aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.1" />
            <ellipse cx="8" cy="8" rx="3" ry="6.2" stroke="currentColor" strokeWidth="1.1" />
            <path d="M2 8H14" stroke="currentColor" strokeWidth="1.1" />
          </svg>
        </span>
        <span className={styles.triggerText}>
          <span className={styles.triggerLabel}>{t('nav.languageLabel')}</span>
          <span className={styles.triggerValue}>
            {localeMeta?.nativeLabel || 'English'}
          </span>
        </span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 7.5L6 4L9.5 7.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open && (
        <div
          ref={menuRef}
          className={styles.dropdown}
          role="listbox"
          aria-label={t('nav.languageLabel')}
        >
          <div className={styles.group}>
            <p className={styles.groupHeading}>{t('nav.phaseOneLabel')}</p>
            <div className={styles.optionsGrid}>
              {coreLocales.map((loc) => {
                const isActive = loc.code === locale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-lang-opt
                    lang={loc.code}
                    dir={loc.dir}
                    onClick={() => handleSelect(loc.code)}
                    className={`${styles.option} ${isActive ? styles.optionActive : ''}`}
                  >
                    <span className={styles.optionNative}>{loc.nativeLabel}</span>
                    <span className={styles.optionMeta}>
                      {loc.code.toUpperCase()}
                      {loc.dir === 'rtl' ? ' · RTL' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.group}>
            <p className={styles.groupHeading}>{t('nav.phaseTwoLabel')}</p>
            <div className={styles.optionsGrid}>
              {phaseTwoLocales.map((loc) => {
                const isActive = loc.code === locale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-lang-opt
                    lang={loc.code}
                    onClick={() => handleSelect(loc.code)}
                    className={`${styles.option} ${isActive ? styles.optionActive : ''}`}
                  >
                    <span className={styles.optionNative}>{loc.nativeLabel}</span>
                    <span className={styles.optionMeta}>{loc.code.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
