import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SectionIndex } from '../../seo/SectionIndex';
import { EditorialImage } from './EditorialImage';
import { ArrowRight } from './ArrowIcon';
import styles from './EditorialCta.module.css';

export function EditorialCta({
  id = 'section-cta',
  eyebrow,
  heading,
  buttonLabel,
  to = '/partner-with-us',
  variant = 'seated',
  customMediaKey
}) {
  const { t, toLocalizedPath } = useI18n();
  const resolvedEyebrow = eyebrow || t('cta.eyebrow');
  const resolvedHeading = heading || t('cta.homeHeading');
  const resolvedButton = buttonLabel || t('cta.partnerWithUs');

  if (variant === 'group') {
    return (
      <SectionIndex id={id} name={resolvedHeading} labelledBy={`${id}-title`} className={styles.groupWrapper}>
        <div className={styles.groupCopy}>
          <div className="container">
            <p className="eyebrow" data-gsap="reveal">{resolvedEyebrow}</p>
            <h2 id={`${id}-title`} className={`serifHeading ${styles.heading}`} data-gsap="reveal">
              {resolvedHeading}
            </h2>
            <div className={styles.btnWrap} data-gsap="reveal">
              <Link to={toLocalizedPath(to)} className="editorialButton">
                <span>{resolvedButton}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.groupMediaStrip}>
          <EditorialImage
            mediaKey="ctaGroupLineup"
            aspectRatio="3071 / 1178"
            tone="light"
            objectFit="cover"
            objectPosition="center bottom"
          />
        </div>
      </SectionIndex>
    );
  }

  if (variant === 'steppe') {
    return (
      <SectionIndex id={id} name={resolvedHeading} labelledBy={`${id}-title`} className={styles.steppeWrapper}>
        <div className={styles.steppeBg}>
          <EditorialImage
            mediaKey={customMediaKey || 'brandLishishiCashmereCta'}
            aspectRatio="3068 / 1000"
            transparentBg
            objectFit="cover"
            objectPosition="center bottom"
            priority
            showSlotHint={false}
          />
          <div className={styles.steppeOverlay} aria-hidden="true" />
        </div>
        <div className={styles.steppeContent}>
          <div className="container">
            <p className={`eyebrow ${styles.steppeEyebrow}`} data-gsap="reveal">{resolvedEyebrow}</p>
            <h2 id={`${id}-title`} className={`serifHeading ${styles.heading}`} data-gsap="reveal">
              {resolvedHeading}
            </h2>
            <div className={styles.btnWrap} data-gsap="reveal">
              <Link to={toLocalizedPath(to)} className="editorialButton">
                <span>{resolvedButton}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </SectionIndex>
    );
  }

  const isDuo = variant === 'duo';

  return (
    <SectionIndex id={id} name={resolvedHeading} labelledBy={`${id}-title`} className={styles.studioWrapper}>
      <div className={styles.studioBg}>
        <EditorialImage
          mediaKey={isDuo ? 'ctaStandingDuo' : 'ctaSeatedWoman'}
          aspectRatio="3 / 1"
          tone="mist"
          objectFit="cover"
          objectPosition={isDuo ? 'left bottom' : 'right bottom'}
          priority
          parallax
          showSlotHint={false}
        />
        <div className={styles.studioMobileVeil} aria-hidden="true" />
      </div>

      <div className={`container ${styles.studioContainer}`}>
        <div className={styles.studioCenter} data-gsap="reveal">
          <p className="eyebrow">{resolvedEyebrow}</p>
          <h2 id={`${id}-title`} className={`serifHeading ${styles.heading}`}>
            {resolvedHeading}
          </h2>
          <div className={styles.btnWrap}>
            <Link to={toLocalizedPath(to)} className="editorialButton">
              <span>{resolvedButton}</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </SectionIndex>
  );
}
