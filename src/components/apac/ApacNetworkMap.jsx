import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import DottedMap from 'dotted-map/without-countries';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { APAC_MARKETS, ORIGIN_PINS } from '../../data/apacMarkets';
import worldMapData from '../../data/worldMap.json';
import { useI18n } from '../../i18n/I18nContext';
import { ArrowUpRight } from '../common/ArrowIcon';
import styles from './ApacNetworkMap.module.css';

function buildDottedWorldGeometry() {
  const map = new DottedMap({ map: worldMapData });
  const { width, height } = map.image;

  const toPct = (pt) => ({
    x: Number(((pt.x / width) * 100).toFixed(2)),
    y: Number(((pt.y / height) * 100).toFixed(2))
  });

  const marketNodes = APAC_MARKETS.map((market) => {
    const projected = map.getPin(market.latLng);
    return {
      ...market,
      svgPoint: projected ? { x: projected.x, y: projected.y } : null,
      pct: projected ? toPct(projected) : market.coords
    };
  });

  const originNodes = ORIGIN_PINS.map((pin) => {
    const projected = map.getPin(pin.latLng);
    return {
      ...pin,
      svgPoint: projected ? { x: projected.x, y: projected.y } : null,
      pct: projected ? toPct(projected) : pin.coords
    };
  });

  const seoulHub = marketNodes[0]?.svgPoint;
  const tradeArcs = originNodes
    .filter((o) => o.svgPoint && seoulHub)
    .map((origin) => {
      const midX = ((origin.svgPoint.x + seoulHub.x) / 2).toFixed(2);
      const peakY = (Math.min(origin.svgPoint.y, seoulHub.y) - height * 0.16).toFixed(2);
      return {
        id: origin.id,
        d: `M ${origin.svgPoint.x} ${origin.svgPoint.y} Q ${midX} ${peakY} ${seoulHub.x} ${seoulHub.y}`
      };
    });

  return {
    width,
    height,
    dots: map.getPoints(),
    marketNodes,
    originNodes,
    tradeArcs
  };
}

export function ApacNetworkMap() {
  const { t, toLocalizedPath } = useI18n();
  const [selectedId, setSelectedId] = useState(APAC_MARKETS[0].id);
  const panelRef = useRef(null);

  const world = useMemo(() => buildDottedWorldGeometry(), []);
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

            {/* subtle trade connection arcs from US / EU-UK to Seoul */}
            {world.tradeArcs.map((arc) => (
              <path
                key={arc.id}
                d={arc.d}
                className={styles.tradeArc}
                fill="none"
              />
            ))}
          </svg>

          {world.originNodes.map((pin) => (
            <div
              key={pin.id}
              className={styles.originPill}
              style={{
                left: `${pin.pct.x}%`,
                top: `${pin.pct.y}%`
              }}
            >
              <span className={styles.originDot} />
              <span>{pin.label}</span>
            </div>
          ))}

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
          {APAC_MARKETS.map((market) => {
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
            <span>{t('cta.discussMarket')}</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </aside>
    </div>
  );
}
