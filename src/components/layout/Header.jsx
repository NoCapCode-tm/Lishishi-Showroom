import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { LishishiLogoMark } from '../common/ArrowIcon';
import styles from './Header.module.css';

export function Header({ onOpenDrawer, isDrawerOpen }) {
  const { t, basePath, localeMeta, toLocalizedPath } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  const navLinks = [
    { label: t('nav.links.about'), to: '/about' },
    { label: t('nav.links.services'), to: '/services' },
    { label: t('nav.links.brands'), to: '/brands' },
    { label: t('nav.links.apacNetwork'), to: '/apac-network' },
    { label: t('nav.links.insights'), to: '/insights' },
    { label: t('nav.links.partnerShort'), to: '/partner-with-us' }
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(
    () => {
      if (!headerRef.current || prefersReducedMotion()) return;
      const brandEl = headerRef.current.querySelector('[data-header-brand]');
      const linkEls = headerRef.current.querySelectorAll('[data-header-item]');

      gsap.fromTo(
        brandEl,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' }
      );

      if (linkEls.length) {
        gsap.fromTo(
          linkEls,
          { opacity: 0, y: -6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.045,
            delay: 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }
    },
    { scope: headerRef }
  );

  const isActivePath = (to) => basePath === to || basePath.startsWith(`${to}/`);

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
    >
      <div className={`container ${styles.inner}`}>
        <Link
          to={toLocalizedPath('/')}
          className={styles.logoLink}
          aria-label={t('brand.name')}
          data-header-brand
        >
          <LishishiLogoMark size={24} className={styles.logoMark} />
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>{t('brand.shortName')}</span>
            <span className={styles.logoSub}>{t('brand.subLocation')}</span>
          </div>
        </Link>

        {/* Desktop horizontal editorial navigation */}
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {navLinks.map((item) => {
            const active = isActivePath(item.to);
            return (
              <Link
                key={item.to}
                to={toLocalizedPath(item.to)}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                aria-current={active ? 'page' : undefined}
                data-header-item
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile / tablet drawer controls */}
        <div className={styles.mobileActions}>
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
