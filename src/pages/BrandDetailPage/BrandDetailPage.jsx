import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { usePublicContent } from '../../context/PublicContentContext';
import { SeoHead, resolveOgImage } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildBrandDetailSchema } from '../../seo/schemaBuilders';
import { getLocalizedBrands, getLocalizedBrandBySlug } from '../../data/brands';
import { BASE_DOMAIN } from '../../i18n/locales';
import { EditorialImage } from '../../components/common/EditorialImage';
import { EditorialCta } from '../../components/common/EditorialCta';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import styles from './BrandDetailPage.module.css';

export function BrandDetailPage() {
  const { slug } = useParams();
  const { t, locale, toLocalizedPath } = useI18n();
  const publicContent = usePublicContent();
  const allBrands = publicContent ? publicContent.getBrands(locale) : getLocalizedBrands(locale);
  const brand = publicContent ? publicContent.getBrandBySlug(slug, locale) : getLocalizedBrandBySlug(slug, locale);

  if (!brand) {
    return <NotFoundPage />;
  }

  const relatedBrands = brand.relatedSlugs
    .map((rSlug) => allBrands.find((b) => b.slug === rSlug))
    .filter(Boolean);

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.brands'), url: toLocalizedPath('/brands') },
    { name: brand.name, url: toLocalizedPath(`/brands/${brand.slug}`) }
  ];

  const relatedLinks = [
    { label: t('nav.links.brands'), to: '/brands' },
    { label: t('nav.links.services'), to: '/services' },
    { label: t('nav.links.apacNetwork'), to: '/apac-network' },
    { label: t('nav.links.partnerWithUs'), to: `/partner-with-us?brand=${encodeURIComponent(brand.slug)}` }
  ];

  const sections = [
    { id: 'brand-hero', name: brand.name },
    { id: 'brand-story', name: t('brands.detail.storyEyebrow') },
    { id: 'brand-collection', name: brand.collectionHeading },
    { id: 'brand-specs', name: t('brands.detail.positioningLabel') },
    { id: 'brand-related', name: t('brands.detail.relatedHeading') },
    { id: 'brand-cta', name: t('cta.brandWholesale', { brand: brand.name }) }
  ];

  const ogImg = resolveOgImage(brand.heroMediaKey);
  const brandSchema = buildBrandDetailSchema(
    `${BASE_DOMAIN}${toLocalizedPath(`/brands/${brand.slug}`)}`,
    brand,
    ogImg.url
  );

  const storyRatios = brand.storyMediaAspectRatios || ['1146 / 1140', '4 / 5'];
  const layeredCfg = brand.heroLayeredConfig;
  const hasLayeredHero = Boolean(brand.heroBodyMediaKey && layeredCfg);
  const isSteppeHero = layeredCfg?.variant === 'lishishi-cashmere';
  const nameParts = brand.name.split(' ');
  const canStaggerName = isSteppeHero && nameParts.length >= 2;
  const heroTitleFirst = canStaggerName ? nameParts[0] : brand.name;
  const heroTitleRest = canStaggerName ? nameParts.slice(1).join(' ') : '';

  return (
    <>
      <SeoHead
        title={`${brand.name} | ${t('brand.name')}`}
        description={`${brand.originCategory} — ${brand.cardSummary} ${brand.storyLead}`}
        pageType="ItemPage"
        imageKey={brand.heroMediaKey}
        sections={sections}
        breadcrumbs={breadcrumbs}
        relatedPaths={relatedLinks.map((l) => l.to)}
        extraSchemas={[brandSchema]}
      />

      {/* Full-Bleed Brand Hero */}
      <SectionIndex
        id="brand-hero"
        name={brand.name}
        labelledBy="brand-hero-title"
        className={`${styles.heroSection} ${hasLayeredHero ? styles.heroSectionLayered : ''} ${
          isSteppeHero ? styles.heroVariantSteppe : ''
        }`}
        style={
          hasLayeredHero
            ? {
                '--hero-ratio': layeredCfg.aspectRatio,
                '--hero-focal-x': layeredCfg.focalX
              }
            : undefined
        }
      >
        {hasLayeredHero ? (
          <>
            <div className={styles.heroLayeredStageBg}>
              <EditorialImage
                mediaKey={brand.heroMediaKey}
                aspectRatio={layeredCfg.aspectRatio}
                tone="charcoal"
                objectFit="fill"
                priority
                animate={false}
              />
              <div className={styles.heroLayeredScrim} aria-hidden="true" />
            </div>

            <div className={styles.heroTitleBehindWrap} data-gsap="hero">
              <h1
                id="brand-hero-title"
                className={`serifHeading ${styles.heroTitleBehind} ${
                  canStaggerName ? styles.heroTitleStaggered : ''
                }`}
              >
                {canStaggerName ? (
                  <>
                    <span className={styles.staggerLine1}>{heroTitleFirst}</span>
                    <span className={styles.staggerLine2}>{heroTitleRest}</span>
                  </>
                ) : (
                  brand.name
                )}
              </h1>
            </div>

            <div className={styles.heroLayeredStageBody} aria-hidden="true">
              <div
                className={styles.heroBodyBox}
                style={{
                  '--hero-body-top': layeredCfg.bodyTop,
                  '--hero-body-height': layeredCfg.bodyHeight
                }}
              >
                <EditorialImage
                  mediaKey={brand.heroBodyMediaKey}
                  aspectRatio={layeredCfg.aspectRatio}
                  transparentBg
                  objectFit="fill"
                  priority
                  animate={false}
                  showSlotHint={false}
                />
              </div>
            </div>

            <div className={`container ${styles.heroOverlayLayered}`}>
              <div className={styles.heroMeta} data-gsap="hero">
                <p className={styles.originLine}>{brand.originCategory}</p>
                <p className={styles.subtitleLine}>{brand.heroSubtitle}</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className={styles.heroBg}>
              <EditorialImage
                mediaKey={brand.heroMediaKey}
                customSrc={brand.customHeroSrc}
                aspectRatio="3069 / 1304"
                tone="charcoal"
                objectPosition="center center"
                priority
                parallax
              />
              <div className={styles.heroScrim} />
            </div>
            <div className={`container ${styles.heroOverlay}`}>
              <div className={styles.heroMeta} data-gsap="hero">
                <p className={styles.originLine}>{brand.originCategory}</p>
                <p className={styles.subtitleLine}>{brand.heroSubtitle}</p>
              </div>
              <h1 id="brand-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
                {brand.name}
              </h1>
            </div>
          </>
        )}
      </SectionIndex>

      {/* The Brand Story 3-Column Band */}
      <SectionIndex id="brand-story" name={t('brands.detail.storyEyebrow')} labelledBy="brand-story-title" className={styles.storySection}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div data-gsap="reveal">
              <p className="eyebrow">{t('brands.detail.storyEyebrow')}</p>
            </div>
            <div data-gsap="reveal">
              <h2 id="brand-story-title" className={`serifHeading ${styles.storyHeading}`}>
                {t('brands.detail.storyHeading')}
              </h2>
            </div>
            <div className={styles.storyCopyCol} data-gsap="reveal">
              <p className={styles.storyLead} data-speakable="true">{brand.storyLead}</p>
              {brand.storyParagraphs.map((para, i) => (
                <p key={i} className={styles.storyBody}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Collection Story Stone Band */}
      <SectionIndex id="brand-collection" name={brand.collectionHeading} labelledBy="brand-collection-title" className={styles.collectionSection}>
        <div className="container">
          <div className={styles.collectionGrid}>
            <div className={styles.collectionMediaPair} data-gsap="stagger">
              <div className={styles.mediaLarge} data-gsap-item>
                <EditorialImage
                  mediaKey={brand.storyMediaKeys[0]}
                  aspectRatio={storyRatios[0]}
                  tone="light"
                  objectPosition="center 20%"
                  parallax
                />
              </div>
              <div className={styles.mediaSmall} data-gsap-item>
                <EditorialImage
                  mediaKey={brand.storyMediaKeys[1]}
                  aspectRatio={storyRatios[1]}
                  tone="light"
                  objectPosition="center 20%"
                  parallax
                />
              </div>
            </div>

            <div className={styles.collectionCopy} data-gsap="reveal">
              <p className="eyebrow">{t('brands.detail.collectionEyebrow')}</p>
              <h2 id="brand-collection-title" className={`serifHeading ${styles.collectionHeading}`}>
                {brand.collectionHeading}
              </h2>
              <p className={styles.storyBody} data-speakable="true">{brand.collectionBody}</p>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* 3-Column Specs Strip */}
      <SectionIndex id="brand-specs" name={t('brands.detail.positioningLabel')} labelledBy="brand-specs-title" className={styles.specsSection}>
        <div className="container">
          <span id="brand-specs-title" style={{ display: 'none' }}>
            {t('brands.detail.positioningLabel')}
          </span>
          <div className={styles.specsGrid} data-gsap="stagger">
            <div className={styles.specCol} data-gsap-item>
              <h3 className={`serifHeading ${styles.specTitle}`}>{t('brands.detail.positioningLabel')}</h3>
              <p className={styles.specText}>{brand.positioning}</p>
            </div>
            <div className={styles.specCol} data-gsap-item>
              <h3 className={`serifHeading ${styles.specTitle}`}>{t('brands.detail.materialsLabel')}</h3>
              <p className={styles.specText}>{brand.materials}</p>
            </div>
            <div className={styles.specCol} data-gsap-item>
              <h3 className={`serifHeading ${styles.specTitle}`}>{t('brands.detail.presenceLabel')}</h3>
              <p className={styles.specText}>{brand.apacPresence}</p>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Related Brands */}
      <SectionIndex id="brand-related" name={t('brands.detail.relatedHeading')} labelledBy="brand-related-title" className={styles.relatedSection}>
        <div className="container">
          <div className={styles.relatedHeader} data-gsap="reveal">
            <p className="eyebrow">{t('brands.detail.relatedEyebrow')}</p>
            <h2 id="brand-related-title" className={`serifHeading ${styles.relatedHeading}`}>
              {t('brands.detail.relatedHeading')}
            </h2>
          </div>

          <div className={styles.relatedGrid} data-gsap="stagger">
            {relatedBrands.map((rel) => (
              <Link
                key={rel.slug}
                to={toLocalizedPath(`/brands/${rel.slug}`)}
                className={styles.relatedCard}
                data-gsap-item
              >
                <EditorialImage
                  mediaKey={rel.cardMediaKey}
                  aspectRatio="1430 / 1160"
                  tone="light"
                  objectPosition="center 20%"
                  parallax
                />
                <div className={styles.relatedMeta}>
                  <h3 className={`serifHeading ${styles.relatedName}`}>{rel.name}</h3>
                  <p className={styles.relatedOrigin}>{rel.originCategory}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionIndex>

      {/* Wholesale CTA */}
      <EditorialCta
        id="brand-cta"
        heading={t('cta.brandWholesale', { brand: brand.name })}
        buttonLabel={t('cta.inquireBrand')}
        to={`/partner-with-us?brand=${encodeURIComponent(brand.slug)}`}
        variant={brand.ctaVariant}
        customMediaKey={brand.ctaMediaKey}
      />
    </>
  );
}
