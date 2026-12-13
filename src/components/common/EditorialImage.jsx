import { useState, useRef, useEffect } from 'react';
import { MEDIA_REGISTRY } from '../../data/media';
import availableAssets from '../../data/availableAssets.json';
import styles from './EditorialImage.module.css';

export function EditorialImage({
  mediaKey,
  aspectRatio,
  className = '',
  imageClassName = '',
  tone = 'stone',
  objectFit = 'cover',
  objectPosition = 'center',
  priority = false,
  parallax = false,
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

  const fileName = availableAssets[meta.stem];
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const src = fileName ? `${baseUrl}images/${fileName}` : null;

  useEffect(() => {
    setErrored(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div
      className={`${styles.frame} ${
        transparentBg ? styles.transparent : styles[tone] || styles.stone
      } ${className}`}
      style={aspectRatio ? { aspectRatio } : { aspectRatio: meta.aspectRatio }}
    >
      <div className={styles.mediaInner} data-gsap="media">
        {src && !errored && (
          <img
            ref={imgRef}
            src={src}
            alt={altOverride || meta.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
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

        {(!src || !loaded || errored) && (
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
