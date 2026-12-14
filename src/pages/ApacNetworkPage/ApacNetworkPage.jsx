import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedFaqs } from '../../data/faqs';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { ApacNetworkMap } from '../../components/apac/ApacNetworkMap';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import styles from './ApacNetworkPage.module.css';
import { useEffect } from 'react';
import axios from 'axios';

export function ApacNetworkPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const apacFaqs = getLocalizedFaqs('apac', locale);
  const regionCards = t('apacNetwork.regions.cards');
  // const[location,setlocation]=useState([]);

  // useEffect(()=>{
  //   (async()=>{
  //     try {
  //       const response = await axios.get(`http://localhost:5000/api/v1/admin/getlocation`,{withCredentials:true})
  //       setlocation(response.data.message)
  //     } catch (error) {
  //       console.log(error.message)
  //     }
  //   })
  // },[])

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.apacNetwork'), url: toLocalizedPath('/apac-network') }
  ];

  const sections = [
    { id: 'apac-hero', name: t('apacNetwork.hero.title') },
    { id: 'apac-map', name: t('apacNetwork.map.selectedEyebrow') },
    { id: 'apac-regions', name: t('apacNetwork.regions.heading') },
    { id: 'apac-faq', name: t('faq.heading') },
    { id: 'apac-related', name: t('nav.exploreHeading') },
    { id: 'apac-cta', name: t('cta.homeHeading') }
  ];

  return (
    <>
      <SeoHead
        title={t('apacNetwork.seoTitle')}
        description={t('apacNetwork.seoDescription')}
        pageType="WebPage"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={apacFaqs}
        imageKey="ctaStandingDuo"
        relatedPaths={['/services', '/brands', '/partner-with-us']}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Header */}
      <SectionIndex id="apac-hero" name={t('apacNetwork.hero.title')} labelledBy="apac-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.headerGrid}>
            <p className="eyebrow" data-gsap="hero">{t('apacNetwork.hero.eyebrow')}</p>
            <h1 id="apac-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
              {t('apacNetwork.hero.title')}
            </h1>
            <p className={styles.heroCaption} data-gsap="hero" data-speakable="true">
              {t('apacNetwork.hero.caption')}
            </p>
          </div>
        </div>
      </SectionIndex>

      {/* Interactive Dotted Map + Selected Market Card */}
      <SectionIndex id="apac-map" name={t('apacNetwork.map.selectedEyebrow')} labelledBy="apac-map-label" className={styles.mapSection}>
        <div className="container">
          <span id="apac-map-label" style={{ display: 'none' }}>
            {t('apacNetwork.map.selectedEyebrow')}
          </span>
          <ApacNetworkMap />
        </div>
      </SectionIndex>

      {/* Regional Intelligence 3-Column Strip */}
      <SectionIndex id="apac-regions" name={t('apacNetwork.regions.heading')} labelledBy="apac-regions-title" className={styles.regionsSection}>
        <div className="container">
          <div className={styles.regionsHeader} data-gsap="reveal">
            <p className="eyebrow">{t('apacNetwork.regions.eyebrow')}</p>
            <h2 id="apac-regions-title" className={`serifHeading ${styles.regionsHeading}`}>
              {t('apacNetwork.regions.heading')}
            </h2>
          </div>

          <div className={styles.regionsGrid} data-gsap="stagger">
            {Array.isArray(regionCards) &&
              regionCards.map((card) => (
                <article key={card.id} className={styles.regionCard} data-gsap-item>
                  <h3 className={`serifHeading ${styles.cardTitle}`}>{card.title}</h3>
                  <p className={styles.cardDesc} data-speakable="true">{card.description}</p>
                  <p className={styles.cardCities}>{card.cities}</p>
                </article>
              ))}
          </div>
        </div>
      </SectionIndex>

      {/* AEO / GEO FAQs */}
      <FaqAccordion id="apac-faq" faqs={apacFaqs} />

      <RelatedPages
        id="apac-related"
        links={[
          { label: t('nav.links.directory'), to: '/directory' },
          // { label: t('nav.links.fashionWeeks'), to: '/fashion-weeks' }, // temporarily hidden
          { label: t('nav.links.services'), to: '/services' },
          { label: t('nav.links.brands'), to: '/brands' }
        ]}
      />

      {/* Bottom Duo CTA */}
      <EditorialCta
        id="apac-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="duo"
      />
    </>
  );
}
