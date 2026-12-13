import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import styles from './Footer.module.css';

export function Footer({ onOpenLanguage }) {
  const { t, toLocalizedPath } = useI18n();

  return (
    <footer className={styles.footer} id="site-footer" data-section-name="Footer">
      <div className="container">
        <div className={styles.topRow} data-gsap="reveal">
          <div className={styles.brandBlock}>
            <p className={styles.brandName}>{t('brand.shortName')}</p>
            <p className={styles.brandSub}>{t('brand.subApac')}</p>
          </div>
          <p className={styles.statement}>{t('brand.tagline')}</p>
        </div>

        <div className={styles.rule} data-gsap="line" />

        <div className={styles.navRow} data-gsap="stagger">
          <div className={styles.spacer} aria-hidden="true" />

          <div className={styles.navCol} data-gsap-item>
            <p className={styles.colHeading}>{t('nav.exploreHeading')}</p>
            <ul className={styles.linkList}>
              <li>
                <Link to={toLocalizedPath('/about')} className={styles.footerLink}>
                  {t('nav.links.about')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/services')} className={styles.footerLink}>
                  {t('nav.links.services')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/brands')} className={styles.footerLink}>
                  {t('nav.links.brands')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/apac-network')} className={styles.footerLink}>
                  {t('nav.links.apacNetwork')}
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.navCol} data-gsap-item>
            <p className={styles.colHeading}>{t('nav.connectHeading')}</p>
            <ul className={styles.linkList}>
              <li>
                <Link to={toLocalizedPath('/partner-with-us')} className={styles.footerLink}>
                  {t('nav.links.partnerWithUs')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/retail-partners')} className={styles.footerLink}>
                  {t('nav.links.retailPartners')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/collaborate')} className={styles.footerLink}>
                  {t('nav.links.collaborate')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/contact')} className={styles.footerLink}>
                  {t('nav.links.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.navCol} data-gsap-item>
            <p className={styles.colHeading}>{t('nav.journalHeading')}</p>
            <ul className={styles.linkList}>
              <li>
                <Link to={toLocalizedPath('/insights')} className={styles.footerLink}>
                  {t('nav.links.insights')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/case-studies')} className={styles.footerLink}>
                  {t('nav.links.caseStudies')}
                </Link>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {t('nav.links.instagram')}
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {t('nav.links.linkedin')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.rule} data-gsap="line" />

        <div className={styles.bottomBar} data-gsap="reveal">
          <a href={`mailto:${t('brand.email')}`} className={styles.bottomMeta}>
            {t('brand.email').toUpperCase()}
          </a>

          <button
            type="button"
            onClick={onOpenLanguage}
            className={styles.bottomCenterBtn}
          >
            {t('brand.locationLine')} · {t('nav.languageLabel').toUpperCase()}
          </button>

          <p className={styles.bottomMeta}>{t('brand.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
