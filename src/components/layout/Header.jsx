import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { LishishiLogoMark } from '../common/ArrowIcon';
import styles from './Header.module.css';

export function Header({ onOpenDrawer, isDrawerOpen }) {
  const { t, localeMeta, toLocalizedPath } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link
          to={toLocalizedPath('/')}
          className={styles.logoLink}
          aria-label={t('brand.name')}
        >
          <LishishiLogoMark size={24} className={styles.logoMark} />
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>{t('brand.shortName')}</span>
            <span className={styles.logoSub}>{t('brand.subLocation')}</span>
          </div>
        </Link>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={() => onOpenDrawer('language')}
            className={styles.localeBtn}
            aria-label={t('nav.languageLabel')}
          >
            <span className={styles.localeCode}>{localeMeta?.nativeLabel || 'English'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('menu')}
            className={styles.menuBtn}
            aria-label={t('nav.menuLabel')}
            aria-expanded={isDrawerOpen}
            aria-controls="site-navigation-drawer"
          >
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
          </button>
        </div>
      </div>
    </header>
  );
}
