import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildDirectoryListSchema } from '../../seo/schemaBuilders';
import { getLocalizedDirectory } from '../../data/directory';
import { BASE_DOMAIN } from '../../i18n/locales';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import { ArrowRight } from '../../components/common/ArrowIcon';
import styles from './DirectoryPage.module.css';

const REGION_KEYS = [
  { key: 'ALL', match: () => true, label: 'ALL CITIES' },
  { key: 'NORTH_ASIA', match: (c) => ['seoul', 'tokyo', 'shanghai', 'hong-kong'].includes(c.slug), label: 'NORTH ASIA' },
  { key: 'SEA', match: (c) => ['singapore', 'bangkok'].includes(c.slug), label: 'SOUTHEAST ASIA' },
  { key: 'OCEANIA_MENA', match: (c) => ['sydney', 'dubai'].includes(c.slug), label: 'OCEANIA & DUBAI' }
];

export function DirectoryPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const cities = getLocalizedDirectory(locale);
  const [activeRegion, setActiveRegion] = useState('ALL');
  const gridRef = useRef(null);

  const selectedFilter = REGION_KEYS.find((r) => r.key === activeRegion) || REGION_KEYS[0];
  const visibleCities = cities.filter(selectedFilter.match);

  useGSAP(
    () => {
      if (!gridRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        gridRef.current.querySelectorAll('[data-dir-card]'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out' }
      );
    },
    { scope: gridRef, dependencies: [activeRegion] }
  );

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.directory'), url: toLocalizedPath('/directory') }
  ];

  const sections = [
    { id: 'directory-hero', name: t('directory.title') },
    { id: 'directory-cities', name: t('directory.eyebrow') },
    { id: 'directory-related', name: t('nav.exploreHeading') },
    { id: 'directory-cta', name: t('cta.homeHeading') }
  ];

  const listSchema = buildDirectoryListSchema(
    `${BASE_DOMAIN}${toLocalizedPath('/directory')}`,
    cities,
    toLocalizedPath
  );

  return (
    <>
      <SeoHead
        title={t('directory.seoTitle')}
        description={t('directory.seoDescription')}
        pageType="CollectionPage"
        imageKey="directorySeoul"
        sections={sections}
        breadcrumbs={breadcrumbs}
        relatedPaths={['/apac-network', /* '/fashion-weeks', */ '/insights', '/brands']}
        extraSchemas={[listSchema]}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <SectionIndex id="directory-hero" name={t('directory.title')} labelledBy="directory-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.headerBlock} data-gsap="hero">
            <p className="eyebrow">{t('directory.eyebrow')}</p>
            <h1 id="directory-hero-title" className={`serifHeading ${styles.heroTitle}`}>
              {t('directory.title')}
            </h1>
            <p className={styles.heroLead} data-speakable="true">
              {t('directory.lead')}
            </p>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label={t('directory.eyebrow')} data-gsap="hero">
            {REGION_KEYS.map((rk) => {
              const selected = activeRegion === rk.key;
              return (
                <button
                  key={rk.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveRegion(rk.key)}
                  className={`${styles.filterBtn} ${selected ? styles.filterActive : ''}`}
                >
                  {rk.label}
                </button>
              );
            })}
          </div>
        </div>
      </SectionIndex>

      <SectionIndex id="directory-cities" name={t('directory.eyebrow')} labelledBy="directory-cities-label" className={styles.gridSection}>
        <div ref={gridRef} className="container">
          <span id="directory-cities-label" style={{ display: 'none' }}>{t('directory.eyebrow')}</span>
          <div className={styles.cityGrid}>
            {visibleCities.map((city, idx) => (
              <article key={city.slug} className={styles.cityCard} data-dir-card>
                <Link to={toLocalizedPath(`/directory/${city.slug}`)} className={styles.cardLink}>
                  <EditorialImage
                    mediaKey={city.mediaKey}
                    aspectRatio="1430 / 1000"
                    objectPosition="center 20%"
                    tone="stone"
                    priority={idx < 2}
                    parallax
                  />
                  <div className={styles.cardBody}>
                    <p className="eyebrow">{city.regionGroup} · {city.country}</p>
                    <h2 className={`serifHeading ${styles.cityTitle}`}>{city.city}</h2>
                    <p className={styles.citySubtitle}>{city.subtitle}</p>
                    <span className={styles.readMore}>
                      <span>{t('directory.viewCityGuide')}</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </SectionIndex>

      <RelatedPages
        id="directory-related"
        links={[
          // { label: t('nav.links.fashionWeeks'), to: '/fashion-weeks' }, // temporarily hidden
          { label: t('nav.links.apacNetwork'), to: '/apac-network' },
          { label: t('nav.links.insights'), to: '/insights' },
          { label: t('nav.links.brands'), to: '/brands' }
        ]}
      />

      <EditorialCta
        id="directory-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="seated"
      />
    </>
  );
}
