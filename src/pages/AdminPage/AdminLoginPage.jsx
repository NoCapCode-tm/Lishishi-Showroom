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
  const { isAuthenticated, login, toasts, dismissToast, notify } = useAdmin();

  const [email, setEmail] = useState('studio@lishishi.com');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('studio@lishishi.com');
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/overview', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const portrait = resolveAdminMedia('brandLishishiCashmereCard');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid studio email address.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your workspace password.');
      return;
    }
    login(email, remember);
    navigate('/admin/overview', { replace: true });
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setResetSent(true);
    notify('Workspace reset instructions displayed');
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
                  <label htmlFor="admin-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    onClick={() => {
                      setResetSent(false);
                      setForgotOpen(true);
                    }}
                  >
                    Forgot password?
                  </button>
                </div>

                {error && <p className={styles.errorBanner}>{error}</p>}

                <button type="submit" className={styles.submitBtn}>
                  <span>Sign In</span>
                  <ArrowRight size={15} />
                </button>

                <p className={styles.demoNote}>
                  UI demonstration only. No account data is transmitted.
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
        title="Reset workspace access"
        maxWidth="28rem"
      >
        {!resetSent ? (
          <form onSubmit={handleForgotSubmit} className={styles.modalForm}>
            <p className={styles.modalDesc}>
              Enter your studio email address to receive demonstration sign-in guidance.
            </p>
            <div className={styles.fieldGroup}>
              <label htmlFor="reset-email" className={styles.label}>
                Studio email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className={styles.input}
              />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Send recovery note
            </button>
          </form>
        ) : (
          <div className={styles.recoveryDone}>
            <p className={styles.modalDesc}>
              This preview environment runs locally in your browser without a remote identity server. Use{' '}
              <strong>studio@lishishi.com</strong> with any passphrase to open the studio workspace.
            </p>
            <button
              type="button"
              className={styles.submitBtn}
              onClick={() => {
                setForgotOpen(false);
                login(resetEmail || 'studio@lishishi.com', true);
                navigate('/admin/overview');
              }}
            >
              <span>Enter workspace now</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </AdminModal>

      <AdminToastList toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
