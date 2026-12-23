import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { LishishiLogoMark, ArrowUpRight } from '../common/ArrowIcon';
import {
  OverviewIcon,
  MarketsIcon,
  ServicesIcon,
  BrandsIcon,
  NewslettersIcon,
  FormsIcon,
  InquiriesIcon,
  MenuIcon,
  CloseIcon
} from './AdminIcons';
import { AdminConfirmModal, AdminToastList } from './AdminOverlays';
import styles from './AdminShell.module.css';

const NAV_ITEMS = [
  { key: 'overview', label: 'Overview', to: '/admin/overview', icon: OverviewIcon },
  { key: 'markets', label: 'Markets', to: '/admin/markets', icon: MarketsIcon },
  { key: 'services', label: 'Services', to: '/admin/services', icon: ServicesIcon },
  { key: 'brands', label: 'Brands', to: '/admin/brands', icon: BrandsIcon },
  { key: 'newsletters', label: 'Newsletters', to: '/admin/newsletters', icon: NewslettersIcon },
  { key: 'forms', label: 'Forms', to: '/admin/forms', icon: FormsIcon },
  { key: 'inquiries', label: 'Inquiries', to: '/admin/inquiries', icon: InquiriesIcon }
];

export function AdminStatusPill({ status, onDark = false }) {
  const norm = (status || '').toLowerCase();
  let variant = 'neutral';
  if (['published', 'active', 'active market', 'core market', 'core hub', 'converted'].includes(norm)) {
    variant = 'green';
  } else if (['draft', 'under review', 'selective market', 'review', 'priority market'].includes(norm)) {
    variant = 'amber';
  } else if (['responded', 'active discussion', 'regional connector', 'established market'].includes(norm)) {
    variant = 'blue';
  } else if (norm === 'new') {
    variant = onDark ? 'onDark' : 'dark';
  }

  return (
    <span className={`${styles.statusPill} ${styles[`pill_${variant}`]}`}>
      <span className={styles.statusDot} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function AdminPageHeader({ pill, title, subtitle, actions }) {
  return (
    <header className={styles.pageHeader}>
      <div className={styles.pageHeaderCopy}>
        {pill && <span className={styles.darkPill}>{pill}</span>}
        <h1 className={styles.pageTitle}>{title}</h1>
        {subtitle && <p className={styles.pageSubtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.pageHeaderActions}>{actions}</div>}
    </header>
  );
}

export function AdminShell({ breadcrumbs = [{ label: 'Overview', to: '/admin/overview' }], children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    userEmail,
    logout,
    kpis,
    hasUnsavedChanges,
    saveAllChanges,
    resetDemoWorkspace,
    toasts,
    dismissToast
  } = useAdmin();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    setMobileNavOpen(false);
    setProfileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;
    const onOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [profileMenuOpen]);

  const isNavActive = (item) => {
    if (item.key === 'overview') {
      return pathname === '/admin' || pathname === '/admin/' || pathname.startsWith('/admin/overview');
    }
    return pathname.startsWith(item.to);
  };

  const handleSignOut = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className={styles.viewport}>
      {/* Mobile Nav Backdrop */}
      {mobileNavOpen && (
        <div
          className={styles.sidebarBackdrop}
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Panel */}
      <aside
        className={`${styles.sidebar} ${mobileNavOpen ? styles.sidebarOpen : ''}`}
        aria-label="Admin workspace navigation"
      >
        <div className={styles.sidebarBrandRow}>
          <Link to="/admin/overview" className={styles.brandLockup}>
            <LishishiLogoMark size={24} className={styles.brandSvg} />
            <span className={styles.brandTextWrap}>
              <span className={styles.brandName}>LISHISHI</span>
              <span className={styles.brandSub}>SHOWROOM · SEOUL</span>
            </span>
          </Link>
          <button
            type="button"
            className={styles.mobileCloseSidebar}
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close sidebar"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <p className={styles.sidebarSectionLabel}>CONTENT</p>

        <nav className={styles.navList}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item);
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`${styles.navItem} ${active ? styles.navItemActive : ''}`}
              >
                <Icon size={16} className={styles.navIcon} />
                <span className={styles.navLabel}>{item.label}</span>
                {item.key === 'inquiries' && (
                  <span className={`${styles.navBadge} ${active ? styles.navBadgeActive : ''}`}>
                    {kpis.newInquiries}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooterNote}>
          <p className={styles.sidebarFooterTitle}>Seoul Studio</p>
          <p className={styles.sidebarFooterEmail}>{userEmail}</p>
        </div>
      </aside>

      {/* Main Workspace Canvas */}
      <div className={styles.workspaceCanvas}>
        <div className={styles.workspaceInner}>
          {/* Top Workspace Bar */}
          <header className={styles.topBar}>
            <div className={styles.topBarLeft}>
              <button
                type="button"
                className={styles.mobileMenuBtn}
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
              >
                <MenuIcon size={18} />
              </button>

              <nav className={styles.breadcrumbs} aria-label="Workspace breadcrumb">
                <Link to="/admin/overview" className={styles.crumbMuted}>
                  Workspace
                </Link>
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <span key={`${crumb.label}-${idx}`} className={styles.crumbSegment}>
                      <span className={styles.crumbSep} aria-hidden="true">/</span>
                      {isLast || !crumb.to ? (
                        <span className={styles.crumbCurrent}>{crumb.label}</span>
                      ) : (
                        <Link to={crumb.to} className={styles.crumbMutedLink}>
                          {crumb.label}
                        </Link>
                      )}
                    </span>
                  );
                })}
              </nav>
            </div>

            <div className={styles.topBarRight}>
              <Link to="/" className={styles.viewSiteBtn}>
                <span>View website</span>
                <ArrowUpRight size={13} />
              </Link>

              <button
                type="button"
                className={`${styles.saveChangesBtn} ${hasUnsavedChanges ? styles.saveChangesDirty : ''}`}
                onClick={saveAllChanges}
              >
                {hasUnsavedChanges && <span className={styles.dirtyDot} aria-hidden="true" />}
                <span>Save changes</span>
              </button>

              {/* Profile Popover Overlay Trigger */}
              <div className={styles.profileWrap} ref={profileRef}>
                <button
                  type="button"
                  className={styles.avatarBtn}
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-label="Studio workspace profile menu"
                  aria-expanded={profileMenuOpen}
                >
                  LS
                </button>

                {profileMenuOpen && (
                  <div className={styles.profileDropdown} role="menu">
                    <div className={styles.profileMeta}>
                      <p className={styles.profileTitle}>Lishishi Studio</p>
                      <p className={styles.profileEmail}>{userEmail}</p>
                      <p className={styles.profileStatus}>Seoul Showroom · Demo Workspace</p>
                    </div>
                    <div className={styles.profileDivider} />
                    <button
                      type="button"
                      className={styles.profileAction}
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setResetModalOpen(true);
                      }}
                    >
                      Restore default demo data
                    </button>
                    <button
                      type="button"
                      className={`${styles.profileAction} ${styles.profileSignOut}`}
                      onClick={handleSignOut}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Page Content Area */}
          <main className={styles.mainContent}>{children}</main>
        </div>
      </div>

      <AdminConfirmModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={resetDemoWorkspace}
        title="Restore baseline demo data?"
        message="This will revert any edits made to brands, markets, services, newsletters, forms, and inquiries back to the initial studio seed."
        confirmLabel="Restore baseline"
      />

      <AdminToastList toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
