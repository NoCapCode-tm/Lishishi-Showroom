import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { SOCIAL_URLS } from '../../seo/schemaBuilders';
import { BASE_DOMAIN } from '../../i18n/locales';
import { getLocalizedFaqs } from '../../data/faqs';
import { EditorialImage } from '../../components/common/EditorialImage';
import { EditorialCta } from '../../components/common/EditorialCta';
import styles from './FounderStoryPage.module.css';

export function FounderStoryPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const aboutFaqs = getLocalizedFaqs('about', locale);
  const milestones = t('about.milestones');

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.about'), url: toLocalizedPath('/about') },
    { name: t('nav.links.founderStory'), url: toLocalizedPath('/about/founder') }
  ];

  const relatedLinks = [
    { label: t('nav.links.about'), to: '/about' },
    { label: t('nav.links.services'), to: '/services' },
    { label: t('nav.links.brands'), to: '/brands' },
    { label: t('nav.links.contact'), to: '/contact' }
  ];

  const sections = [
    { id: 'founder-hero', name: t('about.hero.title') },
    { id: 'founder-biography', name: t('about.biography.heading') },
    { id: 'founder-milestones', name: t('about.biography.eyebrow') },
    { id: 'founder-philosophy', name: t('about.philosophy.eyebrow') },
    { id: 'founder-cta', name: t('cta.homeHeading') }
  ];

  const founderSchema = {
    '@type': 'Person',
    '@id': `${BASE_DOMAIN}/about/founder#founder`,
    name: 'Ashlee Yoon',
    jobTitle: 'Founder & Director',
    email: 'ashlee.yoon@lishishishowroom.com',
    sameAs: [SOCIAL_URLS.founderLinkedin],
    worksFor: { '@id': `${BASE_DOMAIN}/#organization` },
    description: t('about.biography.lead')
  };

  return (
    <>
      <SeoHead
        title={t('about.seoTitle')}
        description={t('about.seoDescription')}
        pageType="ProfilePage"
        imageKey="aboutHero"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={aboutFaqs}
        relatedPaths={relatedLinks.map((l) => l.to)}
        extraSchemas={[founderSchema]}
      />

      {/* Hero Full-Bleed Editorial Study */}
      <SectionIndex id="founder-hero" name={t('about.hero.title')} labelledBy="founder-hero-title" className={styles.heroSection}>
        <div className={styles.heroMedia}>
          <EditorialImage
            mediaKey="aboutHero"
            aspectRatio="3068 / 1304"
            tone="stone"
            imageClassName={styles.heroImg}
            priority
            parallax
          />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroOverlay}>
          <div className="container">
            <p className={`eyebrow ${styles.heroEyebrow}`} data-gsap="hero">
              {t('about.hero.eyebrow')}
            </p>
            <h1 id="founder-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
              {t('about.hero.title')}
            </h1>
          </div>
        </div>
      </SectionIndex>

      {/* Biography 3-Column Editorial Band */}
      <SectionIndex id="founder-biography" name={t('about.biography.heading')} labelledBy="founder-bio-title" className={styles.bioSection}>
        <div className="container">
          <div className={styles.bioGrid}>
            <div className={styles.bioLabelCol} data-gsap="reveal">
              <p className="eyebrow">{t('about.biography.eyebrow')}</p>
            </div>

            <div className={styles.bioHeadingCol} data-gsap="reveal">
              <h2 id="founder-bio-title" className={`serifHeading ${styles.bioHeading}`}>
                {t('about.biography.heading')}
              </h2>
            </div>

            <div className={styles.bioCopyCol} data-gsap="reveal">
              <p className={styles.bioLead} data-speakable="true">
                {t('about.biography.lead')}
              </p>
              <p className={styles.bioBody}>{t('about.biography.p1')}</p>
              <p className={styles.bioBody}>{t('about.biography.p2')}</p>
              <p className={styles.bioBody}>{t('about.biography.p3')}</p>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* 4-Column Milestone Strip */}
      <SectionIndex id="founder-milestones" name="Milestones" labelledBy="founder-milestones-label" className={styles.milestoneSection}>
        <div className="container">
          <span id="founder-milestones-label" className="eyebrow" style={{ display: 'none' }}>
            Milestones
          </span>
          <div className={styles.milestoneGrid} data-gsap="stagger">
            {Array.isArray(milestones) &&
              milestones.map((item) => (
                <article key={item.num} className={styles.milestoneCard} data-gsap-item>
                  <div className={styles.milestoneRule} data-gsap="line" />
                  <p className={styles.milestoneNum}>{item.num}</p>
                  <h3 className={`serifHeading ${styles.milestoneTitle}`}>{item.title}</h3>
                  <p className={styles.milestoneBody}>{item.body}</p>
                </article>
              ))}
          </div>
        </div>
      </SectionIndex>

      {/* Asymmetric Gallery + Philosophy Quote */}
      <SectionIndex id="founder-philosophy" name={t('about.philosophy.eyebrow')} labelledBy="founder-philosophy-label" className={styles.philosophySection}>
        <div className="container">
          <div className={styles.philosophyGrid}>
            <div className={styles.galleryPrimary} data-gsap="reveal">
              <EditorialImage
                mediaKey="aboutStudioMain"
                aspectRatio="994 / 1200"
                objectPosition="center 15%"
                tone="light"
                sizes="(max-width: 600px) 92vw, (max-width: 1020px) 52vw, 38vw"
                parallax
              />
            </div>

            <div className={styles.gallerySecondary} data-gsap="reveal">
              <EditorialImage
                mediaKey="aboutStudioSecondary"
                aspectRatio="680 / 860"
                objectPosition="center 15%"
                tone="stone"
                sizes="(max-width: 600px) 78vw, (max-width: 1020px) 38vw, 24vw"
                parallax
              />
            </div>

            <div className={styles.quoteCol} data-gsap="reveal">
              <p id="founder-philosophy-label" className="eyebrow">
                {t('about.philosophy.eyebrow')}
              </p>
              <blockquote className={`serifQuote ${styles.quote}`} data-speakable="true">
                {t('about.philosophy.quote')}
              </blockquote>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Group CTA Strip */}
      <EditorialCta
        id="founder-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="group"
      />
    </>
  );
}
