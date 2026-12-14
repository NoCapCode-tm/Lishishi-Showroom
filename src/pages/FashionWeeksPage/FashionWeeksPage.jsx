import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildFashionWeeksSchema } from '../../seo/schemaBuilders';
import { getLocalizedFashionWeeks, getLocalizedFashionWeekMeta } from '../../data/fashionWeeks';
import { BASE_DOMAIN } from '../../i18n/locales';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import styles from './FashionWeeksPage.module.css';

export function FashionWeeksPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const weeks = getLocalizedFashionWeeks(locale);
  const { checklist, faqs } = getLocalizedFashionWeekMeta(locale);
  const [regionFilter, setRegionFilter] = useState('all');
  const [seasonFilter, setSeasonFilter] = useState('all');
  const listRef = useRef(null);

  const visibleWeeks = weeks.filter((fw) =>
    regionFilter === 'all' ? true : fw.region === regionFilter
  );

  useGSAP(
    () => {
      if (!listRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        listRef.current.querySelectorAll('[data-fw-card]'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out' }
      );
    },
    { scope: listRef, dependencies: [regionFilter, seasonFilter] }
  );

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.fashionWeeks'), url: toLocalizedPath('/fashion-weeks') }
  ];

  const sections = [
    { id: 'fw-hero', name: t('fashionWeeks.title') },
    { id: 'fw-calendar', name: t('fashionWeeks.eyebrow') },
    { id: 'fw-checklist', name: t('fashionWeeks.checklistHeading') },
    { id: 'fw-faq', name: t('faq.heading') },
    { id: 'fw-related', name: t('nav.exploreHeading') },
    { id: 'fw-cta', name: t('cta.homeHeading') }
  ];

  const fwSchema = buildFashionWeeksSchema(
    `${BASE_DOMAIN}${toLocalizedPath('/fashion-weeks')}`,
    weeks
  );

  return (
    <>
      <SeoHead
        title={t('fashionWeeks.seoTitle')}
        description={t('fashionWeeks.seoDescription')}
        pageType="WebPage"
        imageKey="brandMaisonViureHero"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        relatedPaths={['/directory', '/insights', '/apac-network', '/partner-with-us']}
        extraSchemas={[fwSchema]}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <SectionIndex id="fw-hero" name={t('fashionWeeks.title')} labelledBy="fw-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.headerBlock} data-gsap="hero">
            <p className="eyebrow">{t('fashionWeeks.eyebrow')}</p>
            <h1 id="fw-hero-title" className={`serifHeading ${styles.heroTitle}`}>
              {t('fashionWeeks.title')}
            </h1>
            <p className={styles.heroLead} data-speakable="true">{t('fashionWeeks.lead')}</p>
          </div>

          <div className={styles.filterGroup} data-gsap="hero">
            <div className={styles.filterBar} role="tablist" aria-label="Region">
              {[
                { key: 'all', label: t('fashionWeeks.filters.all') },
                { key: 'europe', label: t('fashionWeeks.filters.europe') },
                { key: 'apac', label: t('fashionWeeks.filters.apac') }
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={regionFilter === opt.key}
                  onClick={() => setRegionFilter(opt.key)}
                  className={`${styles.filterBtn} ${regionFilter === opt.key ? styles.filterActive : ''}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className={styles.filterBar} role="tablist" aria-label="Season">
              {[
                { key: 'all', label: t('fashionWeeks.filters.allSeasons') },
                { key: 'aw', label: t('fashionWeeks.filters.aw') },
                { key: 'ss', label: t('fashionWeeks.filters.ss') }
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={seasonFilter === opt.key}
                  onClick={() => setSeasonFilter(opt.key)}
                  className={`${styles.filterBtn} ${seasonFilter === opt.key ? styles.filterActive : ''}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </SectionIndex>

      <SectionIndex id="fw-calendar" name={t('fashionWeeks.eyebrow')} labelledBy="fw-calendar-label" className={styles.calendarSection}>
        <div ref={listRef} className="container">
          <span id="fw-calendar-label" style={{ display: 'none' }}>{t('fashionWeeks.eyebrow')}</span>
          <div className={styles.cardsStack}>
            {visibleWeeks.map((fw, idx) => (
              <article key={fw.slug} className={styles.fwCard} data-fw-card>
                <div className={styles.fwMedia}>
                  <EditorialImage
                    mediaKey={fw.mediaKey}
                    aspectRatio="1430 / 1000"
                    objectPosition="center 20%"
                    tone="stone"
                    priority={idx === 0}
                    parallax
                  />
                </div>
                <div className={styles.fwBody}>
                  <p className="eyebrow">{fw.region.toUpperCase()} · {fw.country}</p>
                  <h2 className={`serifHeading ${styles.fwTitle}`}>{fw.name}</h2>

                  <div className={styles.windowGrid}>
                    {(seasonFilter === 'all' || seasonFilter === 'aw') && (
                      <div className={styles.windowCell}>
                        <span className={styles.metaLabel}>{t('fashionWeeks.awLabel')}</span>
                        <span className={styles.windowValue}>{fw.awWindow}</span>
                      </div>
                    )}
                    {(seasonFilter === 'all' || seasonFilter === 'ss') && (
                      <div className={styles.windowCell}>
                        <span className={styles.metaLabel}>{t('fashionWeeks.ssLabel')}</span>
                        <span className={styles.windowValue}>{fw.ssWindow}</span>
                      </div>
                    )}
                  </div>

                  <p className={styles.organizerNote}>{fw.organizerNote}</p>

                  <div className={styles.detailGrid}>
                    <div>
                      <span className={styles.metaLabel}>{t('fashionWeeks.districtsLabel')}</span>
                      <p className={styles.detailText}>{fw.keyDistricts}</p>
                    </div>
                    <div>
                      <span className={styles.metaLabel}>{t('fashionWeeks.leadTimeLabel')}</span>
                      <p className={styles.detailText}>{fw.leadTime}</p>
                    </div>
                  </div>

                  <p className={styles.detailText} data-speakable="true">{fw.showroomFocus}</p>

                  <ul className={styles.tipsList}>
                    {fw.tips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionIndex>

      <SectionIndex id="fw-checklist" name={t('fashionWeeks.checklistHeading')} labelledBy="fw-checklist-title" className={styles.checklistSection}>
        <div className="container">
          <div className={styles.checklistHeader} data-gsap="reveal">
            <p className="eyebrow">{t('fashionWeeks.checklistEyebrow')}</p>
            <h2 id="fw-checklist-title" className={`serifHeading ${styles.checklistTitle}`}>
              {t('fashionWeeks.checklistHeading')}
            </h2>
          </div>
          <div className={styles.checklistGrid} data-gsap="stagger">
            {checklist.map((item) => (
              <div key={item.step} className={styles.checkStep} data-gsap-item>
                <span className={styles.stepNum}>{item.step}</span>
                <h3 className={`serifHeading ${styles.stepTitle}`}>{item.title}</h3>
                <p className={styles.detailText}>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionIndex>

      {faqs.length > 0 && <FaqAccordion id="fw-faq" faqs={faqs} />}

      <RelatedPages
        id="fw-related"
        links={[
          { label: t('nav.links.directory'), to: '/directory' },
          { label: t('nav.links.insights'), to: '/insights' },
          { label: t('nav.links.apacNetwork'), to: '/apac-network' },
          { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' }
        ]}
      />

      <EditorialCta
        id="fw-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="duo"
      />
    </>
  );
}
