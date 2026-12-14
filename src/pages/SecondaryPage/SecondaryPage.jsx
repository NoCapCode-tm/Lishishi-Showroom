import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedBrands } from '../../data/brands';
import { getLocalizedInsights } from '../../data/insights';
import { APAC_MARKETS } from '../../data/apacMarkets';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import { ArrowRight } from '../../components/common/ArrowIcon';
import styles from './SecondaryPage.module.css';

export function SecondaryPage({ variant = 'retailPartners' }) {
  const { t, locale, toLocalizedPath } = useI18n();
  const brands = getLocalizedBrands(locale);
  const insights = getLocalizedInsights(locale);
  const isRetail = variant === 'retailPartners';
  const isCollaborate = variant === 'collaborate';
  const isCaseStudies = variant === 'caseStudies';

  const basePath = isRetail
    ? '/retail-partners'
    : isCollaborate
    ? '/collaborate'
    : '/case-studies';

  const pageTitle = t(`secondary.${variant}.title`);
  const pageLead = t(`secondary.${variant}.lead`);
  const pageEyebrow = t(`secondary.${variant}.eyebrow`);

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: pageEyebrow, url: toLocalizedPath(basePath) }
  ];

  const sections = [
    { id: 'secondary-hero', name: pageTitle },
    { id: 'secondary-highlights', name: pageEyebrow },
    { id: 'secondary-related', name: t('nav.exploreHeading') },
    { id: 'secondary-cta', name: t('cta.homeHeading') }
  ];

  const mediaKey = isRetail
    ? 'contactShowroom'
    : isCollaborate
    ? 'brandMaisonViureCard'
    : 'brandAtelierNomaCard';

  const relatedLinks = isRetail
    ? [
        { label: t('nav.links.apacNetwork'), to: '/apac-network' },
        { label: t('nav.links.brands'), to: '/brands' },
        { label: t('nav.links.contact'), to: '/contact' }
      ]
    : isCollaborate
    ? [
        { label: t('nav.links.services'), to: '/services' },
        { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' },
        { label: t('nav.links.contact'), to: '/contact' }
      ]
    : [
        { label: t('nav.links.insights'), to: '/insights' },
        { label: t('nav.links.brands'), to: '/brands' },
        { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' }
      ];

  return (
    <>
      <SeoHead
        title={t(`secondary.${variant}.seoTitle`)}
        description={t(`secondary.${variant}.seoDescription`)}
        pageType="WebPage"
        sections={sections}
        breadcrumbs={breadcrumbs}
        imageKey={mediaKey}
        relatedPaths={relatedLinks.map((item) => item.to)}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Hero Split */}
      <SectionIndex id="secondary-hero" name={pageTitle} labelledBy="secondary-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy} data-gsap="hero">
              <p className="eyebrow">{pageEyebrow}</p>
              <h1 id="secondary-hero-title" className={`serifHeading ${styles.heroTitle}`}>
                {pageTitle}
              </h1>
              <p className={styles.heroLead} data-speakable="true">{pageLead}</p>
              <div className={styles.linkRow}>
                <Link to={toLocalizedPath('/contact')} className="editorialLink">
                  <span>{t('cta.sendInquiry')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className={styles.heroMedia} data-gsap="hero">
              <EditorialImage mediaKey={mediaKey} aspectRatio="4 / 3" tone="stone" priority parallax />
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Variant Highlights */}
      <SectionIndex id="secondary-highlights" name={pageEyebrow} labelledBy="secondary-highlights-label" className={styles.highlightsSection}>
        <div className="container">
          <span id="secondary-highlights-label" style={{ display: 'none' }}>{pageEyebrow}</span>

          {isRetail && (
            <div className={styles.cardsGrid} data-gsap="stagger">
              {APAC_MARKETS.slice(0, 6).map((m) => (
                <article key={m.id} className={styles.highlightCard} data-gsap-item>
                  <p className="eyebrow">{m.status}</p>
                  <h2 className={`serifHeading ${styles.cardTitle}`}>{m.name}</h2>
                  <p className={styles.cardBody}>{m.opportunities}</p>
                  <p className={styles.cardMeta}>{m.keyCities}</p>
                </article>
              ))}
            </div>
          )}

          {isCollaborate && (
            <div className={styles.cardsGrid} data-gsap="stagger">
              {brands.slice(0, 3).map((b) => (
                <Link
                  key={b.slug}
                  to={toLocalizedPath(`/brands/${b.slug}`)}
                  className={styles.highlightCard}
                  data-gsap-item
                >
                  <EditorialImage
                    mediaKey={b.cardMediaKey}
                    aspectRatio="4 / 3"
                    objectPosition="center 20%"
                    tone="light"
                    parallax
                  />
                  <p className="eyebrow">{b.originCategory}</p>
                  <h2 className={`serifHeading ${styles.cardTitle}`}>{b.name}</h2>
                  <p className={styles.cardBody}>{b.cardSummary}</p>
                </Link>
              ))}
            </div>
          )}

          {isCaseStudies && (
            <div className={styles.cardsGrid} data-gsap="stagger">
              {insights.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  to={toLocalizedPath(`/insights/${article.slug}`)}
                  className={styles.highlightCard}
                  data-gsap-item
                >
                  <EditorialImage
                    mediaKey={article.mediaKey}
                    aspectRatio="1430 / 1000"
                    objectPosition="center 15%"
                    tone="light"
                    parallax
                  />
                  <p className="eyebrow">{article.categoryLabel} · {article.date}</p>
                  <h2 className={`serifHeading ${styles.cardTitle}`}>{article.title}</h2>
                  <p className={styles.cardBody}>{article.excerpt}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </SectionIndex>

      <RelatedPages id="secondary-related" links={relatedLinks} />

      <EditorialCta
        id="secondary-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="seated"
      />
    </>
  );
}
