import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedFaqs } from '../../data/faqs';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import { ArrowRight } from '../../components/common/ArrowIcon';
import styles from './AboutPage.module.css';

export function AboutPage() {
  const { t, locale, regionSlug, regionProfile, toLocalizedPath } = useI18n();
  const aboutFaqs = getLocalizedFaqs('about', locale);

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.about'), url: toLocalizedPath('/about') }
  ];

  const relatedLinks = [
    { label: t('nav.links.founderStory'), to: '/about/founder' },
    { label: t('nav.links.services'), to: '/services' },
    { label: t('nav.links.brands'), to: '/brands' },
    { label: t('nav.links.apacNetwork'), to: '/apac-network' }
  ];

  const sections = [
    { id: 'about-hero', name: t('home.hero.title') },
    { id: 'about-approach', name: t('home.approach.heading') },
    { id: 'about-network', name: t('home.networkBand.heading') },
    { id: 'about-founder', name: t('home.founderBand.heading') },
    { id: 'about-related', name: t('nav.exploreHeading') },
    { id: 'about-cta', name: t('cta.homeHeading') }
  ];

  const heroEyebrow =
    regionSlug !== 'global' && regionProfile?.regionTag
      ? `${t('home.hero.eyebrow')} · ${regionProfile.regionTag}`
      : t('home.hero.eyebrow');

  const heroCaption =
    regionSlug !== 'global' && regionProfile?.descriptionPrefix
      ? regionProfile.descriptionPrefix
      : t('home.hero.caption');

  return (
    <>
      <SeoHead
        title={`${t('nav.links.about')} | ${t('home.seoTitle')}`}
        description={t('home.seoDescription')}
        pageType="AboutPage"
        imageKey="homeHero"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={aboutFaqs}
        relatedPaths={relatedLinks.map((l) => l.to)}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Section 1: Seamless Editorial Hero */}
      <SectionIndex id="about-hero" name={t('home.hero.title')} labelledBy="about-hero-title" className={styles.heroSection}>
        <div className={styles.heroStage}>
          <div className={`container ${styles.heroTitleWrap}`}>
            <h1 id="about-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
              {t('home.hero.title')}
            </h1>
          </div>

          <div className={styles.heroMediaOuter}>
            <div className={styles.heroMediaInner}>
              <EditorialImage
                mediaKey="homeHero"
                aspectRatio="2.02 / 1"
                transparentBg
                objectFit="contain"
                objectPosition="bottom center"
                priority
              />
            </div>
          </div>

          <div className={`container ${styles.heroCaptionRow}`}>
            <div className={styles.heroCaption} data-gsap="hero">
              <p className="eyebrow">{heroEyebrow}</p>
              <p className={styles.heroSubcopy} data-speakable="true">
                {heroCaption}
              </p>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Section 2: Our Approach */}
      <SectionIndex id="about-approach" name={t('home.approach.heading')} labelledBy="about-approach-title" className={styles.approachSection}>
        <div className="container">
          <div className={styles.approachGrid}>
            <div className={styles.approachMediaCol} data-gsap="reveal">
              <EditorialImage mediaKey="homeApproach" aspectRatio="1276 / 1360" tone="light" parallax />
              <p className={`eyebrow ${styles.mediaCaption}`}>{t('home.approach.mediaCaption')}</p>
            </div>

            <div className={styles.approachCopyCol} data-gsap="reveal">
              <p className="eyebrow">{t('home.approach.eyebrow')}</p>
              <h2 id="about-approach-title" className={`serifHeading ${styles.sectionHeading}`}>
                {t('home.approach.heading')}
              </h2>
              <p className={styles.bodyText} data-speakable="true">{t('home.approach.p1')}</p>
              <p className={styles.bodyText}>{t('home.approach.p2')}</p>
              <div className={styles.linkWrap}>
                <Link to={toLocalizedPath('/services')} className="editorialLink">
                  <span>{t('cta.exploreServices')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Section 3: The APAC Network Stone Band */}
      <SectionIndex id="about-network" name={t('home.networkBand.heading')} labelledBy="about-network-title" className={styles.networkSection}>
        <div className="container">
          <div className={styles.networkGrid}>
            <div className={styles.networkLeft} data-gsap="reveal">
              <p className="eyebrow">{t('home.networkBand.eyebrow')}</p>
              <h2 id="about-network-title" className={`serifHeading ${styles.sectionHeadingLarge}`}>
                {t('home.networkBand.heading')}
              </h2>
            </div>

            <div className={styles.networkRight} data-gsap="reveal">
              <p className={styles.bodyText} data-speakable="true">{t('home.networkBand.body')}</p>
              <div className={styles.linkWrap}>
                <Link to={toLocalizedPath('/apac-network')} className="editorialLink">
                  <span>{t('cta.exploreNetwork')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Section 4: Founder Story Preview */}
      <SectionIndex id="about-founder" name={t('home.founderBand.heading')} labelledBy="about-founder-title" className={styles.founderSection}>
        <div className="container">
          <div className={styles.founderGrid}>
            <div className={styles.founderCopyCol} data-gsap="reveal">
              <p className="eyebrow">{t('home.founderBand.eyebrow')}</p>
              <h2 id="about-founder-title" className={`serifHeading ${styles.sectionHeadingLarge}`}>
                {t('home.founderBand.heading')}
              </h2>
              <p className={styles.bodyText} data-speakable="true">{t('home.founderBand.body')}</p>
              <div className={styles.linkWrap}>
                <Link to={toLocalizedPath('/about/founder')} className="editorialLink">
                  <span>{t('cta.readFounderStory')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className={styles.founderMediaCol} data-gsap="reveal">
              <EditorialImage mediaKey="homeFounderPortrait" aspectRatio="1 / 1" tone="stone" parallax />
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Contextual Referring Links */}
      <RelatedPages id="about-related" links={relatedLinks} />

      {/* Section 5: CTA Studio Band */}
      <EditorialCta
        id="about-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="seated"
      />
    </>
  );
}
