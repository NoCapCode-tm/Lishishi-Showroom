import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { EditorialCta } from '../../components/common/EditorialCta';
import styles from './AboutPage.module.css';

export function AboutPage() {
  const { t, toLocalizedPath } = useI18n();
  const milestones = t('about.milestones');

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.about'), url: toLocalizedPath('/about') }
  ];

  const sections = [
    { id: 'about-hero', name: t('about.hero.title') },
    { id: 'about-biography', name: t('about.biography.heading') },
    { id: 'about-milestones', name: t('about.biography.eyebrow') },
    { id: 'about-philosophy', name: t('about.philosophy.eyebrow') },
    { id: 'about-cta', name: t('cta.homeHeading') }
  ];

  return (
    <>
      <SeoHead
        title={t('about.seoTitle')}
        description={t('about.seoDescription')}
        pageType="AboutPage"
        sections={sections}
        breadcrumbs={breadcrumbs}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Hero Full-Bleed Editorial Study */}
      <SectionIndex id="about-hero" name={t('about.hero.title')} labelledBy="about-hero-title" className={styles.heroSection}>
        <div className={styles.heroMedia}>
          <EditorialImage mediaKey="aboutHero" aspectRatio="16 / 8.5" tone="charcoal" priority parallax />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroOverlay}>
          <div className="container">
            <p className={`eyebrow ${styles.heroEyebrow}`} data-gsap="hero">
              {t('about.hero.eyebrow')}
            </p>
            <h1 id="about-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
              {t('about.hero.title')}
            </h1>
          </div>
        </div>
      </SectionIndex>

      {/* Biography 3-Column Editorial Band */}
      <SectionIndex id="about-biography" name={t('about.biography.heading')} labelledBy="about-bio-title" className={styles.bioSection}>
        <div className="container">
          <div className={styles.bioGrid}>
            <div className={styles.bioLabelCol} data-gsap="reveal">
              <p className="eyebrow">{t('about.biography.eyebrow')}</p>
            </div>

            <div className={styles.bioHeadingCol} data-gsap="reveal">
              <h2 id="about-bio-title" className={`serifHeading ${styles.bioHeading}`}>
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
      <SectionIndex id="about-milestones" name="Milestones" labelledBy="about-milestones-label" className={styles.milestoneSection}>
        <div className="container">
          <span id="about-milestones-label" className="eyebrow" style={{ display: 'none' }}>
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
      <SectionIndex id="about-philosophy" name={t('about.philosophy.eyebrow')} labelledBy="about-philosophy-label" className={styles.philosophySection}>
        <div className="container">
          <div className={styles.philosophyGrid}>
            <div className={styles.galleryPrimary} data-gsap="reveal">
              <EditorialImage mediaKey="aboutStudioMain" aspectRatio="4 / 5" tone="light" parallax />
            </div>

            <div className={styles.gallerySecondary} data-gsap="reveal">
              <EditorialImage mediaKey="aboutStudioSecondary" aspectRatio="4 / 5" tone="stone" parallax />
            </div>

            <div className={styles.quoteCol} data-gsap="reveal">
              <p id="about-philosophy-label" className="eyebrow">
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
        id="about-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="group"
      />
    </>
  );
}
