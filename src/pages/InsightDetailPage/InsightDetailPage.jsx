import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { buildArticleSchema } from '../../seo/schemaBuilders';
import { getInsightBySlug } from '../../data/insights';
import { BASE_DOMAIN } from '../../i18n/locales';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { EditorialCta } from '../../components/common/EditorialCta';
import { ArrowRight } from '../../components/common/ArrowIcon';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import styles from './InsightDetailPage.module.css';

export function InsightDetailPage() {
  const { slug } = useParams();
  const { t, locale, toLocalizedPath } = useI18n();
  const article = getInsightBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.insights'), url: toLocalizedPath('/insights') },
    { name: article.title, url: toLocalizedPath(`/insights/${article.slug}`) }
  ];

  const sections = [
    { id: 'insight-header', name: article.title },
    { id: 'insight-body', name: article.sections[0]?.heading || article.title },
    { id: 'insight-cta', name: t('cta.homeHeading') }
  ];

  const articleSchema = buildArticleSchema(
    `${BASE_DOMAIN}${toLocalizedPath(`/insights/${article.slug}`)}`,
    article,
    locale
  );

  return (
    <>
      <SeoHead
        title={`${article.title} | ${t('brand.name')}`}
        description={article.excerpt}
        pageType="ItemPage"
        ogType="article"
        sections={sections}
        breadcrumbs={breadcrumbs}
        extraSchemas={[articleSchema]}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <article>
        {/* Editorial Title Header */}
        <SectionIndex id="insight-header" name={article.title} labelledBy="insight-article-title" className={styles.headerSection}>
          <div className="container">
            <div className={styles.titleBlock} data-gsap="hero">
              <p className="eyebrow">
                {article.categoryLabel} · {article.date}
              </p>
              <h1 id="insight-article-title" className={`serifHeading ${styles.articleTitle}`}>
                {article.title}
              </h1>
              <p className={styles.subtitle} data-speakable="true">
                {article.excerpt}
              </p>
            </div>
          </div>

          <div className={styles.heroMediaWrap}>
            <EditorialImage mediaKey={article.mediaKey} aspectRatio="16 / 8.5" tone="stone" priority parallax />
          </div>
        </SectionIndex>

        {/* Centered Long-Form Reading Column */}
        <SectionIndex id="insight-body" name={article.sections[0]?.heading || article.title} labelledBy="insight-body-heading" className={styles.bodySection}>
          <div className="readingContainer">
            <p className={`serifQuote ${styles.leadQuote}`} data-gsap="reveal" data-speakable="true">
              {article.leadQuote}
            </p>

            {article.sections.map((sec, idx) => (
              <div key={idx} className={styles.contentBlock} data-gsap="reveal">
                <h2 id={idx === 0 ? 'insight-body-heading' : undefined} className={`serifHeading ${styles.subHeading}`}>
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className={styles.bodyPara}>{p}</p>
                ))}
              </div>
            ))}

            <div className={styles.quoteBlock} data-gsap="reveal">
              <div className={styles.rule} data-gsap="line" />
              <blockquote className={`serifQuote ${styles.pullQuote}`} data-speakable="true">
                {article.pullQuote}
              </blockquote>
              <div className={styles.rule} data-gsap="line" />
            </div>

            {article.closingSection && (
              <div className={styles.contentBlock} data-gsap="reveal">
                <h2 className={`serifHeading ${styles.subHeading}`}>
                  {article.closingSection.heading}
                </h2>
                {article.closingSection.paragraphs.map((p, idx) => (
                  <p key={idx} className={styles.bodyPara}>{p}</p>
                ))}
              </div>
            )}

            <div className={styles.backRow} data-gsap="reveal">
              <Link to={toLocalizedPath('/insights')} className="editorialLink">
                <span>{t('insights.backToInsights')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </SectionIndex>
      </article>

      {/* Group CTA Strip */}
      <EditorialCta
        id="insight-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="group"
      />
    </>
  );
}
