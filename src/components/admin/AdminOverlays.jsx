import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../../../config';
import { CloseIcon, DotsIcon } from './AdminIcons';
import { AdminThumb, resolveAdminMedia } from './AdminMedia';
import { MEDIA_LIBRARY_OPTIONS } from '../../data/adminSeed';
import styles from './AdminOverlays.module.css';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB strict cap

export function AdminModal({ isOpen, onClose, title, eyebrow, children, footer, maxWidth = '34rem' }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modalCard} style={{ maxWidth }}>
        <div className={styles.modalHeader}>
          <div>
            {eyebrow && <p className={styles.modalEyebrow}>{eyebrow}</p>}
            <h2 className={styles.modalTitle}>{title}</h2>
          </div>
          <button type="button" className={styles.iconCloseBtn} onClick={onClose} aria-label="Close overlay">
            <CloseIcon size={15} />
          </button>
        </div>
        <div className={styles.modalBody}>{children}</div>
        {footer && <div className={styles.modalFooter}>{footer}</div>}
      </div>
    </div>
  );
}

export function AdminDrawer({ isOpen, onClose, title, eyebrow, children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.drawerBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className={styles.drawerPanel}>
        <div className={styles.modalHeader}>
          <div>
            {eyebrow && <p className={styles.modalEyebrow}>{eyebrow}</p>}
            <h2 className={styles.modalTitle}>{title}</h2>
          </div>
          <button type="button" className={styles.iconCloseBtn} onClick={onClose} aria-label="Close drawer">
            <CloseIcon size={15} />
          </button>
        </div>
        <div className={styles.drawerBody}>{children}</div>
      </aside>
    </div>
  );
}

export function AdminActionMenu({ items = [], label = 'Open actions menu' }) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleScrollOrResize = () => setOpen(false);
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [open]);

  const toggleMenu = (e) => {
    e.stopPropagation();
    if (!open && wrapRef.current && typeof window !== 'undefined') {
      const rect = wrapRef.current.getBoundingClientRect();
      const approxHeight = items.filter((i) => !i.hidden).length * 38 + 16;
      const openUp = rect.bottom + approxHeight > window.innerHeight - 16;
      setCoords({
        right: Math.max(12, window.innerWidth - rect.right),
        top: openUp ? undefined : rect.bottom + 6,
        bottom: openUp ? window.innerHeight - rect.top + 6 : undefined
      });
    }
    setOpen((prev) => !prev);
  };

  return (
    <div className={styles.menuWrap} ref={wrapRef}>
      <button
        type="button"
        className={styles.dotsBtn}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={toggleMenu}
      >
        <DotsIcon size={16} />
      </button>

      {open && (
        <div
          className={styles.menuDropdownFixed}
          style={coords || undefined}
          role="menu"
          onClick={(e) => e.stopPropagation()}
        >
          {items.map((item) => {
            if (item.hidden) return null;
            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={`${styles.menuItem} ${item.danger ? styles.menuItemDanger : ''}`}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AdminMediaPickerModal({ isOpen, onClose, currentMediaKey, onSelectMedia }) {
  const [filterText, setFilterText] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);

  const filtered = MEDIA_LIBRARY_OPTIONS.filter(
    (item) =>
      !filterText.trim() ||
      item.designRef.toLowerCase().includes(filterText.toLowerCase()) ||
      item.stem.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleFileChange = async (e) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a JPG, PNG, WebP, or AVIF image file.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Image exceeds the 8 MB upload limit. Please choose a smaller file.');
      return;
    }

    const token =
      typeof window !== 'undefined'
        ? window.localStorage.getItem('lishishi_admin_token_v1') ||
          window.sessionStorage.getItem('lishishi_admin_token_v1') ||
          ''
        : '';

    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', 'lishishi-showroom/media');

    setUploading(true);
    try {
      const res = await axios.post(`${API_URL}/api/v1/admin/upload`, formData, {
        withCredentials: true,
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          'Content-Type': 'multipart/form-data'
        }
      });

      const uploaded = res.data?.data;
      if (!uploaded?.url) {
        throw new Error('Upload response missing image URL');
      }

      onSelectMedia({
        mediaKey: currentMediaKey,
        customSrc: uploaded.url,
        customMeta: {
          name: uploaded.filename || file.name,
          dimensions:
            uploaded.width && uploaded.height
              ? `${uploaded.width} × ${uploaded.height}`
              : `${Math.round(file.size / 1024)} KB`,
          format: uploaded.format || 'WEBP'
        }
      });
      onClose();
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Cloudinary upload failed. Please try again.';
      setUploadError(msg);
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="CLOUDINARY MEDIA · MAX 8 MB"
      title="Replace image asset"
      maxWidth="46rem"
    >
      <div className={styles.mediaPickerControls}>
        <input
          type="search"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Search showroom photography library..."
          className={styles.pickerSearch}
        />
        <label className={styles.uploadBtnLabel}>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleFileChange}
            className={styles.hiddenFile}
          />
          {uploading ? 'Uploading & optimizing...' : 'Upload to Cloudinary (max 8 MB)'}
        </label>
      </div>

      {uploadError && <p className={styles.errorText}>{uploadError}</p>}

      <div className={styles.mediaGrid}>
        {filtered.map((item) => {
          const meta = resolveAdminMedia(item.key);
          const isSelected = item.key === currentMediaKey;
          return (
            <button
              key={item.key}
              type="button"
              className={`${styles.mediaTile} ${isSelected ? styles.mediaTileActive : ''}`}
              onClick={() => {
                onSelectMedia({ mediaKey: item.key, customSrc: '', customMeta: null });
                onClose();
              }}
            >
              <div className={styles.mediaThumbWrap}>
                <AdminThumb mediaKey={item.key} className={styles.mediaGridThumb} size={140} />
              </div>
              <span className={styles.mediaTileName}>{item.designRef}</span>
              <span className={styles.mediaTileMeta}>{meta.dimensions} · {meta.format}</span>
            </button>
          );
        })}
      </div>
    </AdminModal>
  );
}

export function AdminActivityDrawer({ isOpen, onClose, activity }) {
  return (
    <AdminDrawer isOpen={isOpen} onClose={onClose} eyebrow="WORKSPACE LOG" title="Recent activity">
      <div className={styles.activityList}>
        {activity.map((item) => (
          <Link key={item.id} to={item.to} className={styles.activityRow} onClick={onClose}>
            <div>
              <p className={styles.activityTitle}>{item.title}</p>
              <p className={styles.activityDetail}>{item.detail}</p>
            </div>
            <span className={styles.activityTime}>{item.time}</span>
          </Link>
        ))}
      </div>
    </AdminDrawer>
  );
}

export function AdminConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Confirm delete' }) {
  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="CONFIRM ACTION"
      title={title}
      maxWidth="28rem"
      footer={
        <>
          <button type="button" className={styles.btnGhost} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.btnDanger}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className={styles.confirmCopy}>{message}</p>
    </AdminModal>
  );
}

export function AdminToastList({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;
  return (
    <div className={styles.toastStack} aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`${styles.toast} ${styles[`toast_${toast.tone}`] || ''}`}>
          <span className={styles.toastDot} />
          <span className={styles.toastMsg}>{toast.message}</span>
          <button type="button" className={styles.toastClose} onClick={() => onDismiss(toast.id)} aria-label="Dismiss notification">
            <CloseIcon size={12} />
          </button>
        </div>
      ))}
    </div>
  );
}
