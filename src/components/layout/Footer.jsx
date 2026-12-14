import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SOCIAL_URLS } from '../../seo/schemaBuilders';
import { FooterLanguageSelect } from './FooterLanguageSelect';
import styles from './Footer.module.css';

export function Footer() {
  const { t, toLocalizedPath } = useI18n();

  return (
    <footer className={styles.footer} id="site-footer" data-section-name="Footer">
      <div className={`container ${styles.footerInner}`}>
        {/* Top Row: Brand Wordmark + Statement */}
        <div className={styles.topRow} data-gsap="reveal">
          <Link to={toLocalizedPath('/')} className={styles.brandBlock}>
            <span className={styles.brandName}>{t('brand.shortName')}</span>
            <span className={styles.brandSub}>{t('brand.subApac')}</span>
          </Link>
          <p className={styles.statement}>{t('brand.tagline')}</p>
        </div>

        <div className={styles.rule} data-gsap="line" />

        {/* Middle Row: 4-Column Grid matching Final Footer Design */}
        <div className={styles.navRow} data-gsap="stagger">
          {/* Column 1: Connect & Share + Seoul Showroom Details */}
          <div className={`${styles.navCol} ${styles.contactCol}`} data-gsap-item>
            <p className={styles.colHeading}>{t('brand.footer.connectShareHeading')}</p>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={SOCIAL_URLS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {t('brand.footer.linkedinShowroom')}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_URLS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {t('brand.footer.instagramHandle')}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_URLS.founderLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {t('brand.footer.linkedinFounder')}
                </a>
              </li>
            </ul>

            <p className={`${styles.colHeading} ${styles.subHeading}`}>
              {t('brand.footer.seoulShowroomHeading')}
            </p>
            <address className={styles.addressBlock}>
              <p className={styles.addressLine}>{t('brand.footer.locationValue')}</p>
              <a href={t('brand.footer.telHref')} className={styles.footerLink}>
                {t('brand.footer.telText')}
              </a>
              <p className={styles.addressLine}>{t('brand.footer.licenseText')}</p>
            </address>
          </div>

          {/* Column 2: Explore */}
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

          {/* Column 3: Connect */}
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

          {/* Column 4: Journal */}
          <div className={styles.navCol} data-gsap-item>
            <p className={styles.colHeading}>{t('nav.journalHeading')}</p>
            <ul className={styles.linkList}>
              <li>
                <Link to={toLocalizedPath('/insights')} className={styles.footerLink}>
                  {t('nav.links.insights')}
                </Link>
              </li>
              <li>
                <Link to={toLocalizedPath('/directory')} className={styles.footerLink}>
                  {t('nav.links.directory')}
                </Link>
              </li>
              {/* Fashion Weeks temporarily hidden — uncomment to re-enable */}
              {/* <li>
                <Link to={toLocalizedPath('/fashion-weeks')} className={styles.footerLink}>
                  {t('nav.links.fashionWeeks')}
                </Link>
              </li> */}
              <li>
                <a
                  href={SOCIAL_URLS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {t('nav.links.instagram')}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_URLS.linkedin}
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

        {/* Bottom Meta Row */}
        <div className={styles.bottomBar} data-gsap="reveal">
          <a href={`mailto:${t('brand.email')}`} className={`${styles.bottomMeta} ${styles.emailMeta}`}>
            {t('brand.email').toUpperCase()}
          </a>

          <div className={styles.bottomCenter}>
            <span className={styles.bottomLocation}>{t('brand.locationLine')}</span>
            <FooterLanguageSelect />
          </div>

          <div className={styles.legalStack}>
            <p className={styles.bottomMeta}>{t('brand.copyright')}</p>
            <p className={styles.bottomCredit}>
              {t('brand.developedByLabel')}{' '}
              <a
                href="https://nocapcode.cloud"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.creditLink}
              >
                NoCapCode Inc.
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
