import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { ArrowRight } from '../../components/common/ArrowIcon';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  const { t, toLocalizedPath } = useI18n();

  return (
    <>
      <SeoHead
        title={t('notFound.seoTitle')}
        description={t('notFound.seoDescription')}
        noindex
      />

      <SectionIndex id="not-found" name={t('notFound.title')} labelledBy="not-found-title" className={styles.section}>
        <div className="container">
          <div className={styles.box} data-gsap="hero">
            <p className="eyebrow">{t('notFound.eyebrow')}</p>
            <h1 id="not-found-title" className={`serifHeading ${styles.title}`}>
              {t('notFound.title')}
            </h1>
            <p className={styles.body}>{t('notFound.body')}</p>
            <div className={styles.btnWrap}>
              <Link to={toLocalizedPath('/')} className="editorialButton">
                <span>{t('notFound.backHome')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </SectionIndex>
    </>
  );
}
