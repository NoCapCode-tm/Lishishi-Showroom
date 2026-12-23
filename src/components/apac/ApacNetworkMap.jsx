import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import DottedMap from 'dotted-map/without-countries';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { APAC_MARKETS as STATIC_MARKETS } from '../../data/apacMarkets';
import { usePublicContent } from '../../context/PublicContentContext';
import worldMapData from '../../data/worldMap.json';
import { useI18n } from '../../i18n/I18nContext';
import { ArrowUpRight } from '../common/ArrowIcon';
import styles from './ApacNetworkMap.module.css';

function buildDottedWorldGeometry(markets) {
  const map = new DottedMap({ map: worldMapData });
  const { width, height } = map.image;

  const toPct = (pt) => ({
    x: Number(((pt.x / width) * 100).toFixed(2)),
    y: Number(((pt.y / height) * 100).toFixed(2))
  });

  const marketNodes = markets.map((market) => {
    const projected = map.getPin(market.latLng);
    return {
      ...market,
      svgPoint: projected ? { x: projected.x, y: projected.y } : null,
      pct: projected ? toPct(projected) : market.coords
    };
  });

  return {
    width,
    height,
    dots: map.getPoints(),
    marketNodes
  };
}

export function ApacNetworkMap() {
  const { t, toLocalizedPath } = useI18n();
  const publicContent = usePublicContent();
  const liveMarkets = publicContent?.markets || STATIC_MARKETS;
  const [selectedId, setSelectedId] = useState(liveMarkets[0]?.id || 'south-korea');
  const panelRef = useRef(null);

  const world = useMemo(() => buildDottedWorldGeometry(liveMarkets), [liveMarkets]);
  const selectedMarket =
    world.marketNodes.find((m) => m.id === selectedId) || world.marketNodes[0];

  useGSAP(
    () => {
      if (!panelRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        panelRef.current.querySelectorAll('[data-market-animate]'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out' }
      );
    },
    { scope: panelRef, dependencies: [selectedId] }
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.mapCard} data-gsap="reveal">
        <div
          className={styles.mapCanvas}
          style={{ aspectRatio: `${world.width} / ${world.height}` }}
        >
          <svg
            viewBox={`0 0 ${world.width} ${world.height}`}
            className={styles.worldSvg}
            role="img"
            aria-label={t('apacNetwork.hero.title')}
          >
            {world.dots.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.x}
                cy={dot.y}
                r="0.33"
                className={styles.dot}
              />
            ))}
          </svg>

          {world.marketNodes.map((market) => {
            const isSelected = market.id === selectedMarket.id;
            return (
              <button
                key={market.id}
                type="button"
                onClick={() => setSelectedId(market.id)}
                className={`${styles.marketDotBtn} ${
                  isSelected ? styles.marketDotActive : ''
                }`}
                style={{
                  left: `${market.pct.x}%`,
                  top: `${market.pct.y}%`
                }}
                aria-label={market.name}
                aria-pressed={isSelected}
                title={market.name}
              >
                <span className={styles.pinCore} />
                {isSelected && (
                  <span className={styles.activeTag}>{market.name}</span>
                )}
              </button>
            );
          })}
        </div>

        <div className={styles.marketPillsBar} role="tablist" aria-label={t('apacNetwork.hero.title')}>
          {liveMarkets.map((market) => {
            const isActive = market.id === selectedMarket.id;
            return (
              <button
                key={market.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(market.id)}
                className={`${styles.marketChip} ${isActive ? styles.marketChipActive : ''}`}
              >
                {market.name}
              </button>
            );
          })}
        </div>
      </div>

      <aside
        ref={panelRef}
        className={styles.inspector}
        aria-live="polite"
        data-gsap="reveal"
      >
        <p className="eyebrow" data-market-animate>
          {t('apacNetwork.map.selectedEyebrow')}
        </p>
        <h3 className={`serifHeading ${styles.marketTitle}`} data-market-animate>
          {selectedMarket.name}
        </h3>
        <p className={styles.citiesMeta} data-market-animate>
          {selectedMarket.keyCities}
        </p>

        <dl className={styles.metaList}>
          <div className={styles.metaRow} data-market-animate>
            <dt className={styles.metaLabel}>{t('apacNetwork.map.statusLabel')}</dt>
            <dd className={styles.metaValue}>{selectedMarket.status}</dd>
          </div>
          <div className={styles.metaRow} data-market-animate>
            <dt className={styles.metaLabel}>{t('apacNetwork.map.networkLabel')}</dt>
            <dd className={styles.metaValue}>{selectedMarket.network}</dd>
          </div>
          <div className={styles.metaRow} data-market-animate>
            <dt className={styles.metaLabel}>{t('apacNetwork.map.portfolioLabel')}</dt>
            <dd className={styles.metaValue}>{selectedMarket.portfolio}</dd>
          </div>
          <div className={styles.metaRow} data-market-animate>
            <dt className={styles.metaLabel}>{t('apacNetwork.map.opportunitiesLabel')}</dt>
            <dd className={styles.metaValue}>{selectedMarket.opportunities}</dd>
          </div>
        </dl>

        <div className={styles.inspectorFooter} data-market-animate>
          <Link
            to={toLocalizedPath(`/contact?market=${encodeURIComponent(selectedMarket.id)}`)}
            className="editorialLink"
          >
            <span>{selectedMarket.ctaLabel || t('cta.discussMarket')}</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </aside>
    </div>
  );
}
