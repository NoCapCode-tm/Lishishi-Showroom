import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { SectionIndex } from '../../seo/SectionIndex';
import { EditorialImage } from '../common/EditorialImage';
import { ArrowUpRight } from '../common/ArrowIcon';
import styles from './BrandShowcaseSlider.module.css';

const SLIDE_INTERVAL_MS = 5500;

export function BrandShowcaseSlider({ id = 'home-showcase', slides = [] }) {
  const { t, toLocalizedPath } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (slides.length <= 1 || paused || prefersReducedMotion()) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReducedMotion()) return;
      const activeSlide = sectionRef.current.querySelector(
        `[data-slide-index="${activeIndex}"]`
      );
      if (!activeSlide) return;

      const copyEls = activeSlide.querySelectorAll('[data-slide-copy]');
      const bgEl = activeSlide.querySelector('[data-slide-bg]');

      gsap.fromTo(
        copyEls,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.06,
          ease: 'power3.out',
          overwrite: 'auto'
        }
      );

      if (bgEl) {
        gsap.fromTo(
          bgEl,
          { scale: 1.04 },
          { scale: 1, duration: 1.4, ease: 'power2.out', overwrite: 'auto' }
        );
      }
    },
    { scope: sectionRef, dependencies: [activeIndex] }
  );

  if (!slides.length) return null;

  const activeSlideData = slides[activeIndex] || slides[0];

  return (
    <SectionIndex
      id={id}
      name={t('landing.showcase.sectionName')}
      labelledBy={`${id}-heading-${activeIndex}`}
      className={styles.section}
    >
      <div
        ref={sectionRef}
        className={styles.stage}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label={t('landing.showcase.sectionName')}
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.slug}
              data-slide-index={idx}
              className={`${styles.slide} ${isActive ? styles.slideActive : ''}`}
              aria-hidden={!isActive}
            >
              <div className={styles.bgLayer} data-slide-bg>
                <EditorialImage
                  mediaKey={slide.mediaKey}
                  aspectRatio="16 / 9"
                  tone="charcoal"
                  objectPosition="center center"
                  priority={idx === 0}
                  showSlotHint={false}
                />
              </div>

              <div className={styles.scrim} aria-hidden="true" />

              <div className={`container ${styles.contentWrap}`}>
                <div className={styles.copyStack}>
                  <p className={`eyebrow ${styles.eyebrow}`} data-slide-copy>
                    {slide.eyebrow}
                  </p>
                  <h2
                    id={`${id}-heading-${idx}`}
                    className={`serifHeading ${styles.title}`}
                    data-slide-copy
                  >
                    {slide.title}
                  </h2>
                  <p className={styles.subtitle} data-slide-copy>
                    {slide.subtitle}
                  </p>
                  <p className={styles.body} data-slide-copy>
                    {slide.body}
                  </p>
                  <div className={styles.ctaRow} data-slide-copy>
                    <Link
                      to={toLocalizedPath(slide.to)}
                      className={`editorialLink ${styles.brandLink}`}
                      tabIndex={isActive ? 0 : -1}
                    >
                      <span>{t('cta.viewBrand')}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {slides.length > 1 && (
          <div className={`container ${styles.controlsWrap}`}>
            <div
              className={styles.controls}
              role="tablist"
              aria-label={t('landing.showcase.sectionName')}
            >
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${String(idx + 1).padStart(2, '0')} ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`${styles.controlBtn} ${
                      isSelected ? styles.controlBtnActive : ''
                    }`}
                  >
                    <span className={styles.controlNum}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.controlLabel}>{slide.title}</span>
                    <span className={styles.progressTrack} aria-hidden="true">
                      <span
                        key={`${slide.slug}-${activeIndex}-${paused}`}
                        className={`${styles.progressFill} ${
                          isSelected && !paused && !prefersReducedMotion()
                            ? styles.progressRunning
                            : isSelected
                            ? styles.progressStatic
                            : ''
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <span className={styles.srOnly} aria-live="polite">
              {activeSlideData.title}
            </span>
          </div>
        )}
      </div>
    </SectionIndex>
  );
}
