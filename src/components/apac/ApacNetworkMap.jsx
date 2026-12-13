import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { APAC_MARKETS, ORIGIN_PINS } from '../../data/apacMarkets';
import { useI18n } from '../../i18n/I18nContext';
import { ArrowUpRight } from '../common/ArrowIcon';
import styles from './ApacNetworkMap.module.css';

// Stylized world landmass coordinate polygons (0-100 grid) to generate crisp dotted matrix
const CONTINENT_RECTS = [
  // North America
  [10, 22, 26, 36], [14, 15, 29, 24], [18, 36, 25, 44], [21, 44, 24, 48],
  // Greenland
  [33, 10, 41, 18],
  // South America
  [25, 51, 33, 66], [27, 66, 32, 82],
  // Europe
  [44, 18, 56, 35], [42, 24, 45, 34],
  // Africa
  [44, 39, 58, 54], [48, 54, 57, 72],
  // Asia (North, Central, East, South)
  [57, 17, 88, 36], [58, 36, 85, 49], [61, 46, 70, 56], [71, 49, 80, 58],
  // Southeast Asia archipelago
  [74, 59, 83, 66],
  // Australia & NZ
  [80, 70, 90, 81], [91, 80, 94, 86]
];

function generateWorldDots() {
  const dots = [];
  for (let y = 10; y <= 88; y += 2.3) {
    for (let x = 8; x <= 95; x += 1.9) {
      const inside = CONTINENT_RECTS.some(
        ([x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2
      );
      if (inside) {
        dots.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
      }
    }
  }
  return dots;
}

export function ApacNetworkMap() {
  const { t, toLocalizedPath } = useI18n();
  const [selectedId, setSelectedId] = useState(APAC_MARKETS[0].id);
  const panelRef = useRef(null);

  const worldDots = useMemo(() => generateWorldDots(), []);
  const selectedMarket =
    APAC_MARKETS.find((m) => m.id === selectedId) || APAC_MARKETS[0];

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
        <div className={styles.mapCanvas}>
          <svg
            viewBox="0 0 100 95"
            className={styles.worldSvg}
            role="img"
            aria-label={t('apacNetwork.hero.title')}
          >
            {worldDots.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.x}
                cy={dot.y}
                r="0.46"
                className={styles.dot}
              />
            ))}

            {/* subtle trade connection arcs from US / EU-UK to Seoul */}
            <path
              d="M 18 39 Q 50 18 82 40"
              className={styles.tradeArc}
              fill="none"
            />
            <path
              d="M 46 31 Q 64 21 82 40"
              className={styles.tradeArc}
              fill="none"
            />
          </svg>

          {ORIGIN_PINS.map((pin) => (
            <div
              key={pin.id}
              className={styles.originPill}
              style={{
                left: `${pin.coords.x}%`,
                top: `${pin.coords.y}%`
              }}
            >
              <span className={styles.originDot} />
              <span>{pin.label}</span>
            </div>
          ))}

          {APAC_MARKETS.map((market) => {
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
                  left: `${market.coords.x}%`,
                  top: `${market.coords.y}%`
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
