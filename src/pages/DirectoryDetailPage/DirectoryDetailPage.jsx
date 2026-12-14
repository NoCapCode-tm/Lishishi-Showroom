import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead, resolveOgImage } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildCityGuideSchema } from '../../seo/schemaBuilders';
import { getLocalizedDirectoryCityBySlug, getLocalizedDirectory } from '../../data/directory';
import { BASE_DOMAIN } from '../../i18n/locales';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import { ArrowRight } from '../../components/common/ArrowIcon';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import styles from './DirectoryDetailPage.module.css';

export function DirectoryDetailPage() {
  const { slug } = useParams();
  const { t, locale, toLocalizedPath } = useI18n();
  const guide = getLocalizedDirectoryCityBySlug(slug, locale);

  if (!guide) {
    return <NotFoundPage />;
  }

  const otherCities = getLocalizedDirectory(locale)
    .filter((c) => c.slug !== guide.slug)
    .slice(0, 3);

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.directory'), url: toLocalizedPath('/directory') },
    { name: guide.city, url: toLocalizedPath(`/directory/${guide.slug}`) }
  ];

  const sections = [
    { id: 'city-hero', name: guide.heroTitle },
    { id: 'city-districts', name: t('directory.districtsHeading') },
    { id: 'city-institutions', name: t('directory.institutionsHeading') },
    { id: 'city-cadence', name: t('directory.buyingHeading') },
    { id: 'city-faq', name: t('faq.heading') },
    { id: 'city-related', name: t('nav.exploreHeading') },
    { id: 'city-cta', name: t('cta.homeHeading') }
  ];

  const ogImg = resolveOgImage(guide.mediaKey);
  const citySchema = buildCityGuideSchema(
    `${BASE_DOMAIN}${toLocalizedPath(`/directory/${guide.slug}`)}`,
    guide,
    locale,
    ogImg.url
  );

  return (
    <>
      <SeoHead
        title={`${guide.heroTitle} | ${t('brand.name')}`}
        description={guide.summary}
        pageType="ItemPage"
        ogType="article"
        imageKey={guide.mediaKey}
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={guide.faqs || []}
        relatedPaths={['/directory', /* '/fashion-weeks', */ '/apac-network', '/insights']}
        extraSchemas={[citySchema]}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <article>
        <SectionIndex id="city-hero" name={guide.heroTitle} labelledBy="city-hero-title" className={styles.heroSection}>
          <div className="container">
            <div className={styles.heroHeader} data-gsap="hero">
              <p className="eyebrow">{guide.regionGroup} · {guide.country}</p>
              <h1 id="city-hero-title" className={`serifHeading ${styles.heroTitle}`}>
                {guide.heroTitle}
              </h1>
              <p className={styles.heroSubtitle} data-speakable="true">{guide.subtitle}</p>
            </div>
          </div>
          <div className={styles.heroMediaWrap}>
            <EditorialImage
              mediaKey={guide.mediaKey}
              aspectRatio="16 / 9"
              objectPosition="center 22%"
              tone="stone"
              priority
              parallax
            />
          </div>
        </SectionIndex>

        <SectionIndex id="city-districts" name={t('directory.districtsHeading')} labelledBy="city-districts-title" className={styles.summarySection}>
          <div className="container">
            <p className={`serifQuote ${styles.leadQuote}`} data-gsap="reveal" data-speakable="true">
              {guide.leadQuote}
            </p>
            <p className={styles.summaryPara} data-gsap="reveal">{guide.summary}</p>

            <div className={styles.blockHeader} data-gsap="reveal">
              <p className="eyebrow">{guide.city}</p>
              <h2 id="city-districts-title" className={`serifHeading ${styles.sectionHeading}`}>
                {t('directory.districtsHeading')}
              </h2>
            </div>

            <div className={styles.threeColGrid} data-gsap="stagger">
              {guide.districts.map((dist) => (
                <div key={dist.name} className={styles.infoCard} data-gsap-item>
                  <p className="eyebrow">{dist.focus}</p>
                  <h3 className={`serifHeading ${styles.cardTitle}`}>{dist.name}</h3>
                  <p className={styles.cardBody}>{dist.note}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionIndex>

        <SectionIndex id="city-institutions" name={t('directory.institutionsHeading')} labelledBy="city-institutions-title" className={styles.stoneSection}>
          <div className="container">
            <div className={styles.blockHeader} data-gsap="reveal">
              <p className="eyebrow">{t('directory.eyebrow')}</p>
              <h2 id="city-institutions-title" className={`serifHeading ${styles.sectionHeading}`}>
                {t('directory.institutionsHeading')}
              </h2>
            </div>

            <div className={styles.listTable} data-gsap="stagger">
              {guide.institutions.map((inst) => (
                <div key={inst.name} className={styles.listRow} data-gsap-item>
                  <div className={styles.listMain}>
                    <h3 className={`serifHeading ${styles.rowTitle}`}>{inst.name}</h3>
                    <p className="eyebrow">{inst.format} · {inst.district}</p>
                  </div>
                  <p className={styles.rowNote}>{inst.note}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionIndex>

        <SectionIndex id="city-cadence" name={t('directory.buyingHeading')} labelledBy="city-cadence-title" className={styles.lightSection}>
          <div className="container">
            <div className={styles.twoColGrid} data-gsap="stagger">
              <div className={styles.cadenceCol} data-gsap-item>
                <p className="eyebrow">{t('directory.buyingHeading')}</p>
                <h2 id="city-cadence-title" className={`serifHeading ${styles.subHeading}`}>
                  {guide.city}
                </h2>
                <p className={styles.cardBody} data-speakable="true">{guide.buyingCadence}</p>
              </div>
              <div className={styles.cadenceCol} data-gsap-item>
                <p className="eyebrow">{t('directory.climateHeading')}</p>
                <h3 className={`serifHeading ${styles.subHeading}`}>
                  {guide.country}
                </h3>
                <p className={styles.cardBody} data-speakable="true">{guide.climateNotes}</p>
              </div>
            </div>

            <div className={styles.actionsRow} data-gsap="reveal">
              <Link to={guide.marketRoute} className="editorialButton">
                <span>{t('directory.exploreMarket')}</span>
                <ArrowRight size={13} />
              </Link>
              <Link to={toLocalizedPath('/directory')} className="editorialLink">
                <span>{t('directory.backToDirectory')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </SectionIndex>
      </article>

      {guide.faqs?.length > 0 && <FaqAccordion id="city-faq" faqs={guide.faqs} />}

      <RelatedPages
        id="city-related"
        links={[
          ...otherCities.map((c) => ({ label: c.city, to: `/directory/${c.slug}` }))
          // { label: t('nav.links.fashionWeeks'), to: '/fashion-weeks' } // temporarily hidden
        ]}
      />

      <EditorialCta
        id="city-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="group"
      />
    </>
  );
}
