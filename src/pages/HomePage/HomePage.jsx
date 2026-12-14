import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedFaqs } from '../../data/faqs';
import { MEDIA_REGISTRY } from '../../data/media';
import availableAssets from '../../data/availableAssets.json';
import { EditorialImage } from '../../components/common/EditorialImage';
import { BrandShowcaseSlider } from '../../components/home/BrandShowcaseSlider';
import { ArrowRight, ArrowUpRight, LishishiLogoMark } from '../../components/common/ArrowIcon';
import styles from './HomePage.module.css';

const HERO_MEDIA_KEYS = ['homeLandingHero', 'homeLandingHero2', 'homeLandingHero3'];
const HERO_INTERVAL_MS = 5500;

const SERVICE_CARD_MEDIA = [
  { key: 'homeServiceRepresentation', aspectRatio: '4 / 5', objectPosition: 'center 20%' },
  { key: 'brandLigneSeptCard', aspectRatio: '4 / 4.2', objectPosition: '82% 20%' },
  { key: 'brandMaisonViureStory2', aspectRatio: '4 / 5', objectPosition: 'center 15%' }
];

export function HomePage() {
  const { t, locale, regionSlug, regionProfile, toLocalizedPath } = useI18n();
  const homeFaqs = getLocalizedFaqs('home', locale);
  const marketCards = t('landing.marketEntry.cards');
  const showcaseSlides = t('landing.showcase.slides');
  const heroRef = useRef(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const activeHeroKeys = useMemo(() => {
    const available = HERO_MEDIA_KEYS.filter((key) => {
      const stem = MEDIA_REGISTRY[key]?.stem;
      return Boolean(stem && availableAssets[stem]);
    });
    return available.length ? available : ['homeLandingHero'];
  }, []);

  useEffect(() => {
    if (activeHeroKeys.length <= 1 || heroPaused || prefersReducedMotion()) return undefined;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % activeHeroKeys.length);
    }, HERO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeHeroKeys.length, heroPaused]);

  useGSAP(
    () => {
      if (!heroRef.current || prefersReducedMotion() || activeHeroKeys.length <= 1) return;
      const activeLayer = heroRef.current.querySelector(
        `[data-hero-slide="${heroIndex}"]`
      );
      if (activeLayer) {
        gsap.fromTo(
          activeLayer,
          { scale: 1.045 },
          { scale: 1, duration: 1.6, ease: 'power2.out', overwrite: 'auto' }
        );
      }
    },
    { scope: heroRef, dependencies: [heroIndex, activeHeroKeys.length] }
  );

  const breadcrumbs = [{ name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') }];

  const sections = [
    { id: 'home-hero', name: t('landing.hero.title') },
    { id: 'home-gateway', name: t('landing.gateway.heading') },
    { id: 'home-market-entry', name: t('landing.marketEntry.heading') },
    { id: 'home-showcase', name: t('landing.showcase.sectionName') },
    { id: 'home-founder', name: t('landing.founder.heading') },
    { id: 'home-cta', name: t('landing.cta.heading') }
  ];

  const heroSubtitle =
    regionSlug !== 'global' && regionProfile?.descriptionPrefix
      ? regionProfile.descriptionPrefix
      : t('landing.hero.subtitle');

  return (
    <>
      <SeoHead
        title={t('landing.seoTitle')}
        description={t('landing.seoDescription')}
        pageType="WebPage"
        imageKey="homeLandingHero"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={homeFaqs}
        relatedPaths={['/about', '/about/founder', '/services', '/brands', '/apac-network', '/partner-with-us']}
      />

      {/* Section 1: Full-Bleed Auto-Shuffling Hero (Images Only, Static Text) */}
      <SectionIndex
        id="home-hero"
        name={t('landing.hero.title')}
        labelledBy="home-hero-title"
        className={styles.heroSection}
      >
        <div
          ref={heroRef}
          className={styles.heroStage}
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onFocusCapture={() => setHeroPaused(true)}
          onBlurCapture={() => setHeroPaused(false)}
        >
          <div className={styles.heroBg} aria-hidden="true">
            {activeHeroKeys.map((mediaKey, idx) => {
              const isActive = idx === heroIndex;
              return (
                <div
                  key={mediaKey}
                  data-hero-slide={idx}
                  className={`${styles.heroSlideLayer} ${
                    isActive ? styles.heroSlideActive : ''
                  }`}
                >
                  <EditorialImage
                    mediaKey={mediaKey}
                    aspectRatio="3069 / 1304"
                    tone="charcoal"
                    objectPosition="center 22%"
                    priority={idx === 0}
                    showSlotHint={false}
                  />
                </div>
              );
            })}
          </div>
          <div className={styles.heroScrim} aria-hidden="true" />

          <div className={`container ${styles.heroOverlay}`}>
            <div className={styles.heroBottomRow}>
              <div className={styles.heroCopy} data-gsap="hero">
                <h1 id="home-hero-title" className={`serifHeading ${styles.heroTitle}`}>
                  {t('landing.hero.title')}
                </h1>
                <p className={styles.heroSubtitle} data-speakable="true">
                  {heroSubtitle}
                </p>
              </div>

              <div className={styles.heroActions} data-gsap="hero">
                <Link to={toLocalizedPath('/partner-with-us')} className={styles.heroPrimaryBtn}>
                  <span>{t('cta.partnerWithUs')}</span>
                  <ArrowRight size={13} />
                </Link>
                <Link to={toLocalizedPath('/about')} className={styles.heroSecondaryLink}>
                  <span>{t('cta.discoverMore')}</span>
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          </div>

          {activeHeroKeys.length > 1 && (
            <div className={styles.heroDots} role="tablist" aria-label="Hero images">
              {activeHeroKeys.map((key, idx) => {
                const isSelected = idx === heroIndex;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setHeroIndex(idx)}
                    className={`${styles.heroDotBtn} ${
                      isSelected ? styles.heroDotActive : ''
                    }`}
                  >
                    <span className={styles.heroDotTrack} aria-hidden="true">
                      <span
                        key={`${key}-${heroIndex}-${heroPaused}`}
                        className={`${styles.heroDotFill} ${
                          isSelected && !heroPaused && !prefersReducedMotion()
                            ? styles.heroDotRunning
                            : isSelected
                            ? styles.heroDotStatic
                            : ''
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </SectionIndex>

      {/* Section 2: A Strategic Gateway to APAC */}
      <SectionIndex
        id="home-gateway"
        name={t('landing.gateway.heading')}
        labelledBy="home-gateway-title"
        className={styles.gatewaySection}
      >
        <div className="container">
          <div className={styles.gatewayGrid}>
            <div className={styles.gatewayMediaCol} data-gsap="reveal">
              <EditorialImage
                mediaKey="contactShowroom"
                aspectRatio="1212 / 960"
                tone="stone"
                parallax
              />
              <p className={`eyebrow ${styles.mediaCaption}`}>
                {t('landing.gateway.mediaCaption')}
              </p>
            </div>

            <div className={styles.gatewayCopyCol} data-gsap="reveal">
              <p className="eyebrow">{t('landing.gateway.eyebrow')}</p>
              <h2 id="home-gateway-title" className={`serifHeading ${styles.gatewayHeading}`}>
                {t('landing.gateway.heading')}
              </h2>
              <p className={styles.bodyText} data-speakable="true">
                {t('landing.gateway.p1')}
              </p>
              <p className={styles.bodyText}>{t('landing.gateway.p2')}</p>
              <div className={styles.linkWrap}>
                <Link to={toLocalizedPath('/about')} className="editorialLink">
                  <span>{t('landing.gateway.linkLabel')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Section 3: Market Entry, Considered. (Staggered 3-Card Stone Band) */}
      <SectionIndex
        id="home-market-entry"
        name={t('landing.marketEntry.heading')}
        labelledBy="home-market-entry-title"
        className={styles.marketEntrySection}
      >
        <div className="container">
          <div className={styles.marketHeader} data-gsap="reveal">
            <p className="eyebrow">{t('landing.marketEntry.eyebrow')}</p>
            <h2 id="home-market-entry-title" className={`serifHeading ${styles.marketHeading}`}>
              {t('landing.marketEntry.heading')}
            </h2>
            <p className={styles.marketIntro} data-speakable="true">
              {t('landing.marketEntry.intro')}
            </p>
          </div>

          <div className={styles.marketGrid} data-gsap="stagger">
            {Array.isArray(marketCards) &&
              marketCards.map((card, idx) => {
                const media = SERVICE_CARD_MEDIA[idx] || SERVICE_CARD_MEDIA[0];
                return (
                  <Link
                    key={card.id}
                    to={toLocalizedPath('/services')}
                    className={`${styles.serviceCard} ${
                      idx === 1 ? styles.serviceCardOffset : ''
                    }`}
                    data-gsap-item
                  >
                    <EditorialImage
                      mediaKey={media.key}
                      aspectRatio={media.aspectRatio}
                      objectPosition={media.objectPosition}
                      tone="light"
                      parallax
                    />
                    <div className={styles.cardMetaRow}>
                      <span>{card.num}</span>
                      <span>{card.category}</span>
                    </div>
                    <h3 className={`serifHeading ${styles.cardTitle}`}>{card.title}</h3>
                    <p className={styles.cardDesc}>{card.description}</p>
                  </Link>
                );
              })}
          </div>
        </div>
      </SectionIndex>

      {/* Section 4: Auto-Shuffling Brand Showcase (Maison Viure ↔ Lishishi Cashmere) */}
      <BrandShowcaseSlider
        id="home-showcase"
        slides={Array.isArray(showcaseSlides) ? showcaseSlides : []}
      />

      {/* Section 5: Built on Luxury Industry Expertise */}
      <SectionIndex
        id="home-founder"
        name={t('landing.founder.heading')}
        labelledBy="home-founder-title"
        className={styles.founderSection}
      >
        <div className="container">
          <div className={styles.founderGrid}>
            <div className={styles.founderTitleCol} data-gsap="reveal">
              <p className="eyebrow">{t('landing.founder.eyebrow')}</p>
              <h2 id="home-founder-title" className={`serifHeading ${styles.founderHeading}`}>
                {t('landing.founder.heading')}
              </h2>
            </div>

            <div className={styles.founderMediaCol} data-gsap="reveal">
              <EditorialImage
                mediaKey="homeFounderPortrait"
                aspectRatio="1280 / 1260"
                objectPosition="center top"
                tone="stone"
                parallax
              />
              <p className={`eyebrow ${styles.mediaCaption}`}>
                {t('landing.founder.caption')}
              </p>
            </div>

            <div className={styles.founderCopyCol} data-gsap="reveal">
              <p className={styles.bodyText} data-speakable="true">
                {t('landing.founder.body')}
              </p>
              <p className={`serifQuote ${styles.founderNote}`}>
                {t('landing.founder.note')}
              </p>
              <div className={styles.linkWrap}>
                <Link to={toLocalizedPath('/about/founder')} className="editorialLink">
                  <span>{t('landing.founder.linkLabel')}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Section 6: Centered Closing CTA */}
      <SectionIndex
        id="home-cta"
        name={t('landing.cta.heading')}
        labelledBy="home-cta-title"
        className={styles.ctaSection}
      >
        <div className={`container ${styles.ctaInner}`} data-gsap="reveal">
          <LishishiLogoMark size={30} className={styles.ctaMark} />
          <p className="eyebrow">{t('landing.cta.eyebrow')}</p>
          <h2 id="home-cta-title" className={`serifHeading ${styles.ctaHeading}`}>
            {t('landing.cta.heading')}
          </h2>
          <p className={styles.ctaBody} data-speakable="true">
            {t('landing.cta.body')}
          </p>
          <div className={styles.ctaActions}>
            <Link to={toLocalizedPath('/partner-with-us')} className="editorialButton">
              <span>{t('landing.cta.buttonLabel')}</span>
              <ArrowRight size={13} />
            </Link>
            <a href={`mailto:${t('brand.email')}`} className={styles.ctaEmail}>
              {t('brand.email')}
            </a>
          </div>
        </div>
      </SectionIndex>
    </>
  );
}
