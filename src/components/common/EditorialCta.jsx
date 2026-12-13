import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SectionIndex } from '../../seo/SectionIndex';
import { EditorialImage } from './EditorialImage';
import { ArrowRight } from './ArrowIcon';
import styles from './EditorialCta.module.css';

/**
 * Shared editorial CTA band matching all page footer callouts:
 * - variant="seated": soft studio grey band with right seated model
 * - variant="duo": soft studio grey band with left standing duo
 * - variant="group": white band above horizontal B&W editorial group strip
 * - variant="steppe": full-bleed scenic photo background (Lishishi Cashmere)
 */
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
          <EditorialImage mediaKey="ctaGroupLineup" aspectRatio="24 / 6" tone="light" parallax />
        </div>
      </SectionIndex>
    );
  }

  if (variant === 'steppe') {
    return (
      <SectionIndex id={id} name={resolvedHeading} labelledBy={`${id}-title`} className={styles.steppeWrapper}>
        <div className={styles.steppeBg}>
          <EditorialImage mediaKey={customMediaKey || 'brandLishishiCashmereCta'} aspectRatio="21 / 8" tone="stone" parallax />
          <div className={styles.steppeOverlay} />
        </div>
        <div className={styles.steppeContent}>
          <div className="container">
            <p className={`eyebrow ${styles.steppeEyebrow}`} data-gsap="reveal">{resolvedEyebrow}</p>
            <h2 id={`${id}-title`} className={`serifHeading ${styles.heading} ${styles.steppeHeading}`} data-gsap="reveal">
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
      <div className={`container ${styles.studioGrid} ${isDuo ? styles.studioDuoLayout : styles.studioSeatedLayout}`}>
        {isDuo && (
          <div className={styles.sideMediaLeft} data-gsap="reveal">
            <EditorialImage mediaKey="ctaStandingDuo" aspectRatio="4 / 5" tone="mist" parallax showSlotHint={false} />
          </div>
        )}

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

        {!isDuo && (
          <div className={styles.sideMediaRight} data-gsap="reveal">
            <EditorialImage mediaKey="ctaSeatedWoman" aspectRatio="4 / 4.2" tone="mist" parallax showSlotHint={false} />
          </div>
        )}
      </div>
    </SectionIndex>
  );
}
