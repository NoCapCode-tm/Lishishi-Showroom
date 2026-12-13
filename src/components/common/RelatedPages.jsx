import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SectionIndex } from '../../seo/SectionIndex';
import { ArrowRight } from './ArrowIcon';
import styles from './RelatedPages.module.css';

/**
 * Editorial cross-page referring links strip.
 * Enhances internal link equity and user navigation across all showroom sections.
 */
export function RelatedPages({ id = 'section-related-links', links = [] }) {
  const { t, toLocalizedPath } = useI18n();

  if (!links.length) return null;

  return (
    <SectionIndex
      id={id}
      name={t('nav.exploreHeading')}
      labelledBy={`${id}-label`}
      className={styles.section}
    >
      <div className="container">
        <div className={styles.inner} data-gsap="reveal">
          <p id={`${id}-label`} className={`eyebrow ${styles.label}`}>
            {t('nav.exploreHeading')}
          </p>
          <nav aria-label={t('nav.exploreHeading')} className={styles.linkGrid}>
            {links.map((item) => (
              <Link
                key={item.to}
                to={toLocalizedPath(item.to)}
                className={styles.itemLink}
              >
                <span className={styles.itemTitle}>{item.label}</span>
                <ArrowRight size={13} className={styles.arrow} />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </SectionIndex>
  );
}
