import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedInsights } from '../../data/insights';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import styles from './InsightsPage.module.css';

export function InsightsPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const insights = getLocalizedInsights(locale);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const gridRef = useRef(null);

  const filterOptions = [
    { key: 'ALL', label: t('insights.filters.all') },
    { key: 'MARKET REPORTS', label: t('insights.filters.marketReports') },
    { key: 'RETAIL TRENDS', label: t('insights.filters.retailTrends') },
    { key: 'BRAND LAUNCHES', label: t('insights.filters.brandLaunches') },
    { key: 'INDUSTRY', label: t('insights.filters.industry') },
    { key: 'GROWTH STORIES', label: t('insights.filters.growthStories') },
    { key: 'MATERIAL GUIDES', label: t('insights.filters.materialGuides') }
  ];

  const visibleArticles =
    activeFilter === 'ALL'
      ? insights
      : insights.filter((item) => item.category === activeFilter);

  const leadArticle = visibleArticles[0];
  const secondaryArticles = visibleArticles.slice(1);

  useGSAP(
    () => {
      if (!gridRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        gridRef.current.querySelectorAll('[data-insight-card]'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
      );
    },
    { scope: gridRef, dependencies: [activeFilter] }
  );

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.insights'), url: toLocalizedPath('/insights') }
  ];

  const sections = [
    { id: 'insights-hero', name: t('insights.hero.title') },
    { id: 'insights-feed', name: t('nav.links.insights') },
    { id: 'insights-related', name: t('nav.exploreHeading') },
    { id: 'insights-cta', name: t('cta.insightsHeading') }
  ];

  return (
    <>
      <SeoHead
        title={t('insights.seoTitle')}
        description={t('insights.seoDescription')}
        pageType="CollectionPage"
        sections={sections}
        breadcrumbs={breadcrumbs}
        imageKey="brandAtelierNomaCard"
        relatedPaths={['/brands', '/apac-network', '/partner-with-us']}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Header & Filter Bar */}
      <SectionIndex id="insights-hero" name={t('insights.hero.title')} labelledBy="insights-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.headerBlock} data-gsap="hero">
            <p className="eyebrow">{t('insights.hero.eyebrow')}</p>
            <h1 id="insights-hero-title" className={`serifHeading ${styles.heroTitle}`}>
              {t('insights.hero.title')}
            </h1>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label={t('insights.hero.eyebrow')} data-gsap="hero">
            {filterOptions.map((opt) => {
              const isSelected = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.key)}
                  className={`${styles.filterBtn} ${isSelected ? styles.filterActive : ''}`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </SectionIndex>

      {/* Editorial Feed */}
      <SectionIndex id="insights-feed" name={t('nav.links.insights')} labelledBy="insights-feed-label" className={styles.feedSection}>
        <div ref={gridRef} className="container">
          <span id="insights-feed-label" style={{ display: 'none' }}>
            {t('nav.links.insights')}
          </span>

          {leadArticle && (
            <article className={styles.leadArticle} data-insight-card>
              <Link to={toLocalizedPath(`/insights/${leadArticle.slug}`)} className={styles.articleLink}>
                <EditorialImage
                  mediaKey={leadArticle.mediaKey}
                  aspectRatio="1430 / 1000"
                  objectPosition="center 15%"
                  tone="stone"
                  priority
                  parallax
                />
                <div className={styles.articleMeta}>
                  <p className={styles.metaLine}>
                    {leadArticle.categoryLabel} · {leadArticle.date}
                  </p>
                  <h2 className={`serifHeading ${styles.leadTitle}`}>{leadArticle.title}</h2>
                  <p className={styles.excerpt}>{leadArticle.excerpt}</p>
                </div>
              </Link>
            </article>
          )}

          {secondaryArticles.length > 0 && (
            <div className={styles.secondaryGrid}>
              {secondaryArticles.map((item) => (
                <article key={item.slug} className={styles.secondaryCard} data-insight-card>
                  <Link to={toLocalizedPath(`/insights/${item.slug}`)} className={styles.articleLink}>
                    <EditorialImage
                      mediaKey={item.mediaKey}
                      aspectRatio="1430 / 1000"
                      objectPosition="center 20%"
                      tone="stone"
                      parallax
                    />
                    <div className={styles.articleMeta}>
                      <p className={styles.metaLine}>
                        {item.categoryLabel} · {item.date}
                      </p>
                      <h3 className={`serifHeading ${styles.secondaryTitle}`}>{item.title}</h3>
                      <p className={styles.excerpt}>{item.excerpt}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </SectionIndex>

      <RelatedPages
        id="insights-related"
        links={[
          { label: t('nav.links.directory'), to: '/directory' },
          // { label: t('nav.links.fashionWeeks'), to: '/fashion-weeks' }, // temporarily hidden
          { label: t('nav.links.brands'), to: '/brands' },
          { label: t('nav.links.apacNetwork'), to: '/apac-network' }
        ]}
      />

      {/* Seated CTA */}
      <EditorialCta
        id="insights-cta"
        heading={t('cta.insightsHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="seated"
      />
    </>
  );
}
