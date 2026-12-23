import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { resolveAdminMedia } from '../../components/admin/AdminMedia';
import { LishishiLogoMark, ArrowRight } from '../../components/common/ArrowIcon';
import { EyeIcon } from '../../components/admin/AdminIcons';
import { AdminModal, AdminToastList } from '../../components/admin/AdminOverlays';
import styles from './AdminLoginPage.module.css';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, userEmail, login, toasts, dismissToast } = useAdmin();

  const [userid, setUserid] = useState(() => (userEmail && userEmail !== 'studio@lishishi.com' ? userEmail : ''));
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/overview', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const portrait = resolveAdminMedia('brandLishishiCashmereCard');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!userid.trim()) {
      setError('Please enter your admin login ID.');
      return;
    }
    if (!password) {
      setError('Please enter your workspace password.');
      return;
    }

    setSubmitting(true);
    const result = await login(userid, password, remember);
    setSubmitting(false);

    if (result.ok) {
      navigate('/admin/overview', { replace: true });
    } else {
      setError(result.error || 'Authentication failed.');
    }
  };

  return (
    <>
      <SeoHead
        title="Admin Sign In | Lishishi Showroom"
        description="Private studio workspace sign in for Lishishi Showroom."
        noindex
      />

      <div className={styles.page}>
        <div className={styles.splitGrid}>
          {/* Left Editorial Visual */}
          <div className={styles.visualCard}>
            <img
              src={portrait.src}
              alt={portrait.alt}
              className={styles.visualImg}
              loading="eager"
            />
            <div className={styles.visualScrim} aria-hidden="true" />
            <p className={styles.visualCaption}>
              Content, markets and relationships
              <br />
              considered in one place.
            </p>
          </div>

          {/* Right Sign-In Form Card */}
          <div className={styles.formCard}>
            <div className={styles.formContainer}>
              <div className={styles.brandLockup}>
                <LishishiLogoMark size={26} className={styles.logoMark} />
                <div className={styles.brandText}>
                  <span className={styles.brandName}>LISHISHI</span>
                  <span className={styles.brandSub}>SHOWROOM · SEOUL</span>
                </div>
              </div>

              <span className={styles.privatePill}>PRIVATE WORKSPACE</span>

              <h1 className={styles.heading}>Welcome back.</h1>
              <p className={styles.subheading}>
                Sign in to manage the Lishishi digital experience.
              </p>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.fieldGroup}>
                  <label htmlFor="admin-userid" className={styles.label}>
                    Admin ID / Email
                  </label>
                  <input
                    id="admin-userid"
                    type="text"
                    autoComplete="username"
                    value={userid}
                    onChange={(e) => setUserid(e.target.value)}
                    placeholder="studio@lishishi.com"
                    className={styles.input}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="admin-password" className={styles.label}>
                    Password
                  </label>
                  <div className={styles.passwordWrap}>
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter workspace password"
                      className={styles.input}
                    />
                    <button
                      type="button"
                      className={styles.eyeToggle}
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      <EyeIcon size={16} off={showPassword} />
                    </button>
                  </div>
                </div>

                <div className={styles.optionsRow}>
                  <label className={styles.rememberLabel}>
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className={styles.checkbox}
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    className={styles.forgotBtn}
                    onClick={() => setForgotOpen(true)}
                  >
                    Forgot password?
                  </button>
                </div>

                {error && <p className={styles.errorBanner}>{error}</p>}

                <button type="submit" disabled={submitting} className={styles.submitBtn}>
                  <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
                  <ArrowRight size={15} />
                </button>

                <p className={styles.demoNote}>
                  Authenticated against Lishishi Studio backend service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      <AdminModal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        eyebrow="WORKSPACE RECOVERY"
        title="Backend credential management"
        maxWidth="28rem"
      >
        <div className={styles.recoveryDone}>
          <p className={styles.modalDesc}>
            Workspace access uses the constant administrator credentials configured in your backend environment variables (<code>ADMIN_LOGIN_ID</code> & <code>ADMIN_PASSWORD</code>). Update those values on your server host to rotate access.
          </p>
          <button
            type="button"
            className={styles.submitBtn}
            onClick={() => setForgotOpen(false)}
          >
            <span>Return to sign in</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </AdminModal>

      <AdminToastList toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
