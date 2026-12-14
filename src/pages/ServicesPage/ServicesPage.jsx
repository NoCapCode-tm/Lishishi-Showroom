import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildServicesSchema } from '../../seo/schemaBuilders';
import { SERVICES } from '../../data/services';
import { getLocalizedFaqs } from '../../data/faqs';
import { BASE_DOMAIN } from '../../i18n/locales';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { EditorialCta } from '../../components/common/EditorialCta';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import { ArrowUpRight } from '../../components/common/ArrowIcon';
import styles from './ServicesPage.module.css';

export function ServicesPage() {
  const { t, locale, regionProfile, toLocalizedPath } = useI18n();
  const serviceFaqs = getLocalizedFaqs('services', locale);

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.services'), url: toLocalizedPath('/services') }
  ];

  const relatedLinks = [
    { label: t('nav.links.brands'), to: '/brands' },
    { label: t('nav.links.apacNetwork'), to: '/apac-network' },
    { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' },
    { label: t('nav.links.caseStudies'), to: '/case-studies' }
  ];

  const sections = [
    { id: 'services-hero', name: t('services.hero.title') },
    { id: 'services-practice', name: t('services.practice.heading') },
    { id: 'services-faq', name: t('faq.heading') },
    { id: 'services-related', name: t('nav.exploreHeading') },
    { id: 'services-cta', name: t('cta.servicesHeading') }
  ];

  const servicesSchema = buildServicesSchema(
    `${BASE_DOMAIN}${toLocalizedPath('/services')}`,
    regionProfile
  );

  return (
    <>
      <SeoHead
        title={t('services.seoTitle')}
        description={t('services.seoDescription')}
        pageType="WebPage"
        imageKey="servicesHero"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={serviceFaqs}
        relatedPaths={relatedLinks.map((l) => l.to)}
        extraSchemas={[servicesSchema]}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Hero Banner */}
      <SectionIndex id="services-hero" name={t('services.hero.title')} labelledBy="services-hero-title" className={styles.heroSection}>
        <div className={styles.heroBg}>
          <EditorialImage
            mediaKey="servicesHero"
            aspectRatio="3068 / 1304"
            tone="light"
            objectPosition="center center"
            priority
            parallax
          />
          <div className={styles.heroMobileVeil} aria-hidden="true" />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <h1 id="services-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
            {t('services.hero.title')}
          </h1>

          <div className={styles.heroCaptionBlock} data-gsap="hero">
            <p className="eyebrow">{t('services.hero.eyebrow')}</p>
            <p className={styles.heroCaption} data-speakable="true">
              {t('services.hero.caption')}
            </p>
          </div>
        </div>
      </SectionIndex>

      {/* Eight Capabilities Table */}
      <SectionIndex id="services-practice" name={t('services.practice.heading')} labelledBy="services-practice-title" className={styles.practiceSection}>
        <div className="container">
          <div className={styles.practiceHeader}>
            <div className={styles.eyebrowCol} data-gsap="reveal">
              <p className="eyebrow">{t('services.practice.eyebrow')}</p>
            </div>
            <div className={styles.headingCol} data-gsap="reveal">
              <h2 id="services-practice-title" className={`serifHeading ${styles.practiceHeading}`}>
                {t('services.practice.heading')}
              </h2>
            </div>
            <div className={styles.noteCol} data-gsap="reveal">
              <p className={styles.practiceNote}>{t('services.practice.note')}</p>
            </div>
          </div>

          <div className={styles.capabilityList} data-gsap="stagger">
            {SERVICES.map((svc) => (
              <article key={svc.id} id={svc.id} className={styles.capabilityRow} data-gsap-item>
                <div className={styles.rowHeader}>
                  <span className={styles.num}>{svc.num}</span>
                  <h3 className={`serifHeading ${styles.svcTitle}`}>{svc.title}</h3>
                </div>

                <div className={styles.rowCol}>
                  <p className={styles.colLabel}>{t('services.practice.colWhat')}</p>
                  <p className={styles.colText}>{svc.whatItIs}</p>
                </div>

                <div className={styles.rowCol}>
                  <p className={styles.colLabel}>{t('services.practice.colHow')}</p>
                  <p className={styles.colText}>{svc.howItWorks}</p>
                </div>

                <div className={styles.rowCol}>
                  <p className={styles.colLabel}>{t('services.practice.colBenefit')}</p>
                  <p className={styles.colText}>{svc.theBenefit}</p>
                </div>

                <div className={styles.rowAction}>
                  <Link
                    to={toLocalizedPath(`/partner-with-us?service=${encodeURIComponent(svc.id)}`)}
                    className={styles.arrowAction}
                    aria-label={`${svc.title} — ${t('cta.partnerWithUs')}`}
                  >
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionIndex>

      {/* AEO / GEO FAQs */}
      <FaqAccordion id="services-faq" faqs={serviceFaqs} />

      {/* Contextual Referring Links */}
      <RelatedPages id="services-related" links={relatedLinks} />

      {/* Bottom Studio CTA */}
      <EditorialCta
        id="services-cta"
        heading={t('cta.servicesHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="seated"
      />
    </>
  );
}
