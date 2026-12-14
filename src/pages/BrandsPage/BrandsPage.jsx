import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildBrandsListSchema } from '../../seo/schemaBuilders';
import { getLocalizedBrands } from '../../data/brands';
import { getLocalizedFaqs } from '../../data/faqs';
import { BASE_DOMAIN } from '../../i18n/locales';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import styles from './BrandsPage.module.css';

export function BrandsPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const brands = getLocalizedBrands(locale);
  const brandFaqs = getLocalizedFaqs('brands', locale);

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.brands'), url: toLocalizedPath('/brands') }
  ];

  const relatedLinks = [
    { label: t('nav.links.services'), to: '/services' },
    { label: t('nav.links.apacNetwork'), to: '/apac-network' },
    { label: t('nav.links.retailPartners'), to: '/retail-partners' },
    { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' }
  ];

  const sections = [
    { id: 'brands-hero', name: t('brands.hero.title') },
    { id: 'brands-portfolio', name: t('nav.links.brands') },
    { id: 'brands-faq', name: t('faq.heading') },
    { id: 'brands-related', name: t('nav.exploreHeading') },
    { id: 'brands-cta', name: t('cta.brandsHeading') }
  ];

  const listSchema = buildBrandsListSchema(`${BASE_DOMAIN}${toLocalizedPath('/brands')}`);

  return (
    <>
      <SeoHead
        title={t('brands.seoTitle')}
        description={t('brands.seoDescription')}
        pageType="CollectionPage"
        imageKey="brandMaisonViureGrid"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={brandFaqs}
        relatedPaths={relatedLinks.map((l) => l.to)}
        extraSchemas={[listSchema]}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Header Band */}
      <SectionIndex id="brands-hero" name={t('brands.hero.title')} labelledBy="brands-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.headerGrid}>
            <p className="eyebrow" data-gsap="hero">{t('brands.hero.eyebrow')}</p>
            <h1 id="brands-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
              {t('brands.hero.title')}
            </h1>
            <p className={styles.heroCaption} data-gsap="hero" data-speakable="true">
              {t('brands.hero.caption')}
            </p>
          </div>
        </div>
      </SectionIndex>

      {/* Staggered Asymmetric Editorial Brand Grid */}
      <SectionIndex id="brands-portfolio" name={t('nav.links.brands')} labelledBy="brands-portfolio-label" className={styles.portfolioSection}>
        <div className="container">
          <span id="brands-portfolio-label" style={{ display: 'none' }}>
            {t('nav.links.brands')}
          </span>

          <div className={styles.staggerGrid} data-gsap="stagger">
            {brands.map((brand, idx) => {
              const isOffsetRight = idx % 2 === 1;
              return (
                <article
                  key={brand.slug}
                  className={`${styles.brandCard} ${isOffsetRight ? styles.offsetCard : ''}`}
                  data-gsap-item
                >
                  <Link to={toLocalizedPath(`/brands/${brand.slug}`)} className={styles.cardLink}>
                    <div className={styles.cardMedia}>
                      <EditorialImage
                        mediaKey={brand.cardMediaKey}
                        aspectRatio={isOffsetRight ? '1057 / 1160' : '1430 / 1160'}
                        tone="stone"
                        objectPosition="center 20%"
                        parallax
                      />
                    </div>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardIndex}>{brand.index}</span>
                      <h2 className={`serifHeading ${styles.brandName}`}>{brand.name}</h2>
                      <p className={styles.originCategory}>{brand.originCategory}</p>
                      <p className={styles.brandSummary}>{brand.cardSummary}</p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </SectionIndex>

      {/* AEO / GEO FAQs */}
      <FaqAccordion id="brands-faq" faqs={brandFaqs} />

      {/* Contextual Referring Links */}
      <RelatedPages id="brands-related" links={relatedLinks} />

      {/* Bottom Duo CTA */}
      <EditorialCta
        id="brands-cta"
        heading={t('cta.brandsHeading')}
        buttonLabel={t('cta.explorePartnerships')}
        to="/partner-with-us"
        variant="duo"
      />
    </>
  );
}
