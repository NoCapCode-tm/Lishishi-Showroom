import { MEDIA_REGISTRY } from '../../data/media';
import availableAssets from '../../data/availableAssets.json';
import optimizedAssets from '../../data/optimizedAssets.json';

/**
 * Resolves either a MEDIA_REGISTRY key, a local data: URL upload,
 * or a direct workspace asset filename into a CSP-safe src + metadata object.
 */
export function resolveAdminMedia(mediaKeyOrSrc, customDataUrl = '', customMeta = null) {
  if (customDataUrl && typeof customDataUrl === 'string' && customDataUrl.startsWith('data:image/')) {
    return {
      src: customDataUrl,
      alt: customMeta?.name || 'Uploaded image preview',
      filename: customMeta?.name || 'Uploaded-image.jpg',
      dimensions: customMeta?.dimensions || 'Custom upload',
      format: customMeta?.format || 'IMAGE'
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
    const dims = opt?.width && opt?.height ? `${opt.width} × ${opt.height}` : '2400 × 1600';

    return {
      src,
      alt: meta.alt,
      filename: fileName,
      dimensions: dims,
      format: ext
    };
  }

  // Fallback to crisp studio showroom visual
  const fallback = MEDIA_REGISTRY.contactShowroom;
  const opt = optimizedAssets[fallback.stem];
  const fileName = availableAssets[fallback.stem];
  const baseUrl = import.meta.env.BASE_URL || '/';
  return {
    src: opt?.src ? `${baseUrl}${opt.src.replace(/^\//, '')}` : `${baseUrl}images/${fileName}`,
    alt: fallback.alt,
    filename: fileName || 'Campaign-image.jpg',
    dimensions: opt?.width && opt?.height ? `${opt.width} × ${opt.height}` : '2400 × 1600',
    format: 'JPG'
  };
}

export function AdminThumb({ mediaKey, customSrc, customMeta, alt, className = '', size = 40 }) {
  const resolved = resolveAdminMedia(mediaKey, customSrc, customMeta);
  return (
    <img
      src={resolved.src}
      alt={alt || resolved.alt}
      width={size}
      height={size}
      loading="lazy"
      className={className}
      style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
    />
  );
}
