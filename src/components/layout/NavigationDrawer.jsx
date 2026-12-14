import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { SOCIAL_URLS } from '../../seo/schemaBuilders';
import { LishishiLogoMark, ArrowUpRight } from '../common/ArrowIcon';
import styles from './NavigationDrawer.module.css';

export function NavigationDrawer({ isOpen, initialTab = 'menu', onClose }) {
  const { t, locale, locales, prefix, toLocalizedPath, switchLocale, switchRegionRoute } = useI18n();
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useGSAP(
    () => {
      if (!isOpen || !overlayRef.current) return;
      if (prefersReducedMotion()) return;

      const items = overlayRef.current.querySelectorAll('[data-drawer-item]');
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      );
      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.03,
          ease: 'power3.out',
          delay: 0.08
        }
      );

      if (initialTab === 'language') {
        const langSection = overlayRef.current.querySelector('#drawer-language-section');
        langSection?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    },
    { scope: overlayRef, dependencies: [isOpen, initialTab] }
  );

  if (!isOpen) return null;

  const coreLocales = locales.filter((l) => l.phase === 1);
  const phaseTwoLocales = locales.filter((l) => l.phase === 2);

  const primaryLinks = [
    { label: t('nav.links.home'), to: '/' },
    { label: t('nav.links.about'), to: '/about' },
    { label: t('nav.links.services'), to: '/services' },
    { label: t('nav.links.brands'), to: '/brands' },
    { label: t('nav.links.apacNetwork'), to: '/apac-network' },
    { label: t('nav.links.insights'), to: '/insights' },
    { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' },
    { label: t('nav.links.contact'), to: '/contact' }
  ];

  const secondaryLinks = [
    { label: t('nav.links.founderStory'), to: '/about/founder' },
    { label: t('nav.links.directory'), to: '/directory' },
    // { label: t('nav.links.fashionWeeks'), to: '/fashion-weeks' }, // temporarily hidden
    { label: t('nav.links.retailPartners'), to: '/retail-partners' },
    { label: t('nav.links.collaborate'), to: '/collaborate' }
  ];

  const handleSelectLocale = (code) => {
    switchLocale(code);
    onClose();
  };

  const handleSelectRegion = (routePrefix) => {
    switchRegionRoute(routePrefix);
    onClose();
  };

  const featuredRegionRoutes = [
    { label: 'Global', route: '/' },
    { label: 'United States', route: '/us' },
    { label: 'Europe Hub', route: '/eu' },
    { label: 'APAC Hub', route: '/apac' },
    { label: 'United Kingdom', route: '/uk' },
    { label: 'UAE (EN)', route: '/ae' },
    { label: 'UAE (العربية)', route: '/ae/ar' },
    { label: 'South Korea', route: '/kr' },
    { label: 'Japan', route: '/jp' },
    { label: 'China', route: '/cn' },
    { label: 'Hong Kong', route: '/hk' },
    { label: 'HK (EN)', route: '/hk/en' },
    { label: 'Singapore', route: '/sg' },
    { label: 'SG (中文)', route: '/sg/zh' },
    { label: 'Australia', route: '/au' },
    { label: 'France', route: '/fr' },
    { label: 'Germany', route: '/de' },
    { label: 'Italy', route: '/it' },
    { label: 'Switzerland', route: '/ch' },
    { label: 'Belgium', route: '/be' }
  ];

  return (
    <div
      id="site-navigation-drawer"
      ref={overlayRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.menuLabel')}
    >
      <div className={`container ${styles.drawerTop}`}>
        <Link to={toLocalizedPath('/')} onClick={onClose} className={styles.brandLockup}>
          <LishishiLogoMark size={24} />
          <div className={styles.brandText}>
            <span className={styles.brandName}>{t('brand.shortName')}</span>
            <span className={styles.brandSub}>{t('brand.subApac')}</span>
          </div>
        </Link>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className={styles.closeBtn}
          aria-label={t('nav.closeLabel')}
        >
          <span>{t('nav.closeLabel')}</span>
          <span className={styles.closeIcon} aria-hidden="true">×</span>
        </button>
      </div>

      <div className={`container ${styles.drawerBody}`}>
        <nav className={styles.navColumn} aria-label="Showroom navigation">
          <p className={styles.colLabel} data-drawer-item>{t('nav.exploreHeading')}</p>
          <ul className={styles.primaryList}>
            {primaryLinks.map((item) => (
              <li key={item.to} data-drawer-item>
                <Link
                  to={toLocalizedPath(item.to)}
                  onClick={onClose}
                  className={styles.primaryLink}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} className={styles.linkArrow} />
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.secondaryBlock} data-drawer-item>
            <p className={styles.colLabel}>{t('nav.connectHeading')}</p>
            <div className={styles.secondaryRow}>
              {secondaryLinks.map((item) => (
                <Link
                  key={item.to}
                  to={toLocalizedPath(item.to)}
                  onClick={onClose}
                  className={styles.secondaryLink}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div id="drawer-language-section" className={styles.localeColumn}>
          <div className={styles.localeGroup} data-drawer-item>
            <p className={styles.colLabel}>{t('nav.languageLabel')} — {t('nav.phaseOneLabel')}</p>
            <div className={styles.localeGrid}>
              {coreLocales.map((loc) => {
                const isActive = loc.code === locale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => handleSelectLocale(loc.code)}
                    className={`${styles.localeChip} ${isActive ? styles.localeChipActive : ''}`}
                    lang={loc.code}
                    dir={loc.dir}
                  >
                    <span className={styles.nativeName}>{loc.nativeLabel}</span>
                    <span className={styles.langMeta}>
                      {loc.code.toUpperCase()} {loc.dir === 'rtl' ? '· RTL' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.localeGroup} data-drawer-item>
            <p className={styles.colLabel}>{t('nav.phaseTwoLabel')}</p>
            <div className={styles.localeGrid}>
              {phaseTwoLocales.map((loc) => {
                const isActive = loc.code === locale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => handleSelectLocale(loc.code)}
                    className={`${styles.localeChip} ${isActive ? styles.localeChipActive : ''}`}
                    lang={loc.code}
                  >
                    <span className={styles.nativeName}>{loc.nativeLabel}</span>
                    <span className={styles.langMeta}>{loc.code.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.localeGroup} data-drawer-item>
            <p className={styles.colLabel}>REGIONAL ROUTES &amp; HUBS</p>
            <div className={styles.regionGrid}>
              {featuredRegionRoutes.map((r) => {
                const currentRoute = prefix || '/';
                const isActive = currentRoute === r.route;
                return (
                  <button
                    key={r.route}
                    type="button"
                    onClick={() => handleSelectRegion(r.route)}
                    className={`${styles.regionChip} ${isActive ? styles.localeChipActive : ''}`}
                  >
                    <span>{r.label}</span>
                    <span className={styles.langMeta}>{r.route}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.showroomNote} data-drawer-item>
            <p className={styles.tagline}>{t('brand.tagline')}</p>
            <div className={styles.secondaryRow}>
              <a href={`mailto:${t('brand.email')}`} className={styles.emailLink}>
                {t('brand.email')}
              </a>
              <a
                href={SOCIAL_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.emailLink}
              >
                {t('nav.links.instagram')} ↗
              </a>
              <a
                href={SOCIAL_URLS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.emailLink}
              >
                {t('nav.links.linkedin')} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
