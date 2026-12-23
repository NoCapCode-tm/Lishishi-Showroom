import { useState, useRef, useEffect } from 'react';
import { MEDIA_REGISTRY } from '../../data/media';
import availableAssets from '../../data/availableAssets.json';
import optimizedAssets from '../../data/optimizedAssets.json';
import { optimizeCloudinaryUrl } from '../admin/AdminMedia';
import styles from './EditorialImage.module.css';

export function EditorialImage({
  mediaKey,
  customSrc = '',
  aspectRatio,
  className = '',
  imageClassName = '',
  tone = 'stone',
  objectFit = 'cover',
  objectPosition = 'center',
  sizes = '100vw',
  priority = false,
  parallax = false,
  animate = true,
  transparentBg = false,
  alt: altOverride,
  showSlotHint = true,
  children
}) {
  const meta = MEDIA_REGISTRY[mediaKey] || {
    stem: mediaKey,
    aspectRatio: '16 / 9',
    alt: 'Lishishi Showroom editorial visual',
    designRef: mediaKey
  };

  const opt = optimizedAssets[meta.stem];
  const fileName = availableAssets[meta.stem];
  const imgRef = useRef(null);
  const hasCustomUrl = Boolean(customSrc && /^https?:\/\//i.test(customSrc));
  const [loaded, setLoaded] = useState(Boolean(priority && (hasCustomUrl || opt?.src || fileName)));
  const [errored, setErrored] = useState(false);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const src = hasCustomUrl
    ? optimizeCloudinaryUrl(customSrc, 1440)
    : opt?.src
    ? `${baseUrl}${opt.src.replace(/^\//, '')}`
    : fileName
    ? `${baseUrl}images/${fileName}`
    : null;
  const srcSet = hasCustomUrl
    ? [
        `${optimizeCloudinaryUrl(customSrc, 800)} 800w`,
        `${optimizeCloudinaryUrl(customSrc, 1440)} 1440w`,
        `${optimizeCloudinaryUrl(customSrc, 2000)} 2000w`
      ].join(', ')
    : opt?.srcset
    ? opt.srcset
        .split(',')
        .map((entry) => {
          const trimmed = entry.trim();
          return trimmed.startsWith('/') ? `${baseUrl}${trimmed.slice(1)}` : trimmed;
        })
        .join(', ')
    : undefined;

  useEffect(() => {
    setErrored(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else if (!priority) {
      setLoaded(false);
    }
  }, [src, priority]);

  return (
    <div
      className={`${styles.frame} ${
        transparentBg ? styles.transparent : styles[tone] || styles.stone
      } ${className}`}
      style={aspectRatio ? { aspectRatio } : { aspectRatio: meta.aspectRatio }}
    >
      <div className={styles.mediaInner} data-gsap={animate ? 'media' : undefined}>
        {src && !errored && (
          <img
            ref={imgRef}
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            width={opt?.width || undefined}
            height={opt?.height || undefined}
            alt={altOverride || meta.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchpriority={priority ? 'high' : undefined}
            onError={() => setErrored(true)}
            onLoad={() => setLoaded(true)}
            style={{ objectFit, objectPosition }}
            className={`${styles.image} ${
              parallax && objectFit === 'cover' ? styles.imageParallax : ''
            } ${
              loaded ? styles.imageVisible : styles.imageHidden
            } ${imageClassName}`}
            data-gsap={parallax ? 'parallax' : undefined}
            data-gsap-shift={parallax ? '5' : undefined}
          />
        )}

        {!transparentBg && (!src || !loaded || errored) && (
          <div
            className={styles.fallbackCanvas}
            data-gsap={parallax ? 'parallax' : undefined}
            data-gsap-shift={parallax ? '4' : undefined}
            role="img"
            aria-label={altOverride || meta.alt}
          >
            <div className={styles.fallbackInner}>
              <span className={styles.fallbackMark}>LISHISHI</span>
              {showSlotHint && (
                <span className={styles.fallbackSlot}>/images/{meta.stem}</span>
              )}
            </div>
          </div>
        )}
      </div>

      {children}
    </div>
  );
}
