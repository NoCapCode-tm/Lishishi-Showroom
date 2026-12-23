import { MEDIA_REGISTRY } from '../../data/media';
import availableAssets from '../../data/availableAssets.json';
import optimizedAssets from '../../data/optimizedAssets.json';

/**
 * Optimizes Cloudinary image URLs cleanly with auto-format, auto-quality, and max width.
 */
export function optimizeCloudinaryUrl(rawUrl, width = 1440) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  if (!rawUrl.includes('res.cloudinary.com') || !rawUrl.includes('/image/upload/')) {
    return rawUrl;
  }
  const [prefix, rest] = rawUrl.split('/image/upload/');
  if (!rest || rest.startsWith('f_auto,q_auto')) {
    return rawUrl;
  }
  const safeW = Number.isFinite(Number(width)) && Number(width) > 0 ? Number(width) : 1440;
  return `${prefix}/image/upload/f_auto,q_auto,c_limit,w_${safeW}/${rest}`;
}

/**
 * Resolves either a Cloudinary URL, a MEDIA_REGISTRY key, or fallback studio asset
 * into an optimized CSP-safe image URL + metadata.
 */
export function resolveAdminMedia(mediaKeyOrSrc, customUrl = '', customMeta = null) {
  if (customUrl && typeof customUrl === 'string' && /^https?:\/\//i.test(customUrl)) {
    const optimized = optimizeCloudinaryUrl(customUrl, 1440);
    return {
      src: optimized,
      alt: customMeta?.name || 'Cloudinary studio image',
      filename: customMeta?.name || customUrl.split('/').pop()?.split('?')[0] || 'cloudinary-asset',
      dimensions: customMeta?.dimensions || 'Cloudinary CDN',
      format: customMeta?.format || 'AUTO'
    };
  }

  const meta = MEDIA_REGISTRY[mediaKeyOrSrc];
  if (meta) {
    const opt = optimizedAssets[meta.stem];
    const fileName = availableAssets[meta.stem] || `${meta.stem}.png`;
    const baseUrl = import.meta.env.BASE_URL || '/';
    const src = opt?.src
      ? `${baseUrl}${opt.src.replace(/^\//, '')}`
      : `${baseUrl}images/${fileName}`;
    const ext = (fileName.split('.').pop() || 'PNG').toUpperCase();
    const dims = opt?.width && opt?.height ? `${opt.width} × ${opt.height}` : 'Editorial asset';

    return {
      src,
      alt: meta.alt,
      filename: fileName,
      dimensions: dims,
      format: ext
    };
  }

  const fallback = MEDIA_REGISTRY.contactShowroom;
  const opt = optimizedAssets[fallback.stem];
  const fileName = availableAssets[fallback.stem];
  const baseUrl = import.meta.env.BASE_URL || '/';
  return {
    src: opt?.src ? `${baseUrl}${opt.src.replace(/^\//, '')}` : `${baseUrl}images/${fileName}`,
    alt: fallback.alt,
    filename: fileName || 'contact-seoul-showroom.png',
    dimensions: opt?.width && opt?.height ? `${opt.width} × ${opt.height}` : 'Editorial asset',
    format: 'WEBP'
  };
}

export function AdminThumb({ mediaKey, customSrc, customMeta, alt, className = '', size = 40 }) {
  const resolved = resolveAdminMedia(mediaKey, customSrc, customMeta);
  const thumbSrc = customSrc ? optimizeCloudinaryUrl(resolved.src, Math.max(size * 3, 240)) : resolved.src;
  return (
    <img
      src={thumbSrc}
      alt={alt || resolved.alt}
      width={size}
      height={size}
      loading="lazy"
      className={className}
      style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
    />
  );
}
