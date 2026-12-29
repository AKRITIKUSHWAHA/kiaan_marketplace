import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Layers,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  TrendingUp,
  User,
  X
} from 'lucide-react';
import kiaanLogo from '../assets/kiaan-logo.jpg';
import loginBgWhite from '../assets/login-bg-white.jpg';

/**
 * Premium Enterprise Login Page
 * Editorial typographic left branding panel paired with a refined SaaS authentication card,
 * strictly preserving the Kiaan Technology Black, White, Orange, and Gold palette.
 */
export default function LoginPage({
  email,
  onEmailChange,
  password,
  onPasswordChange,
  errorMessage,
  onSubmit,
  onBackToStorefront,
  onDemoCustomerLogin
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => {
    try {
      return localStorage.getItem('kiaan_remember_me') === 'true';
    } catch {
      return false;
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [localError, setLocalError] = useState('');
  const [viewMode, setViewMode] = useState('login'); // 'login' | 'forgot'
  const [recoveryEmail, setRecoveryEmail] = useState(email || '');
  const [recoverySent, setRecoverySent] = useState(false);
  const [legalModal, setLegalModal] = useState(null); // 'terms' | 'privacy' | null

  const onEmailChangeRef = useRef(onEmailChange);

  useEffect(() => {
    onEmailChangeRef.current = onEmailChange;
  }, [onEmailChange]);

  // Restore remembered email if present
  useEffect(() => {
    try {
      const remembered = localStorage.getItem('kiaan_remember_me') === 'true';
      const savedEmail = localStorage.getItem('kiaan_remembered_email');
      if (remembered && savedEmail && onEmailChangeRef.current) {
        onEmailChangeRef.current(savedEmail);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const validateEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;

    const trimmedEmail = (email || '').trim();
    const trimmedPassword = (password || '').trim();

    if (!trimmedEmail) {
      setLocalError('Please enter your email address.');
      return;
    }
    if (!validateEmail(trimmedEmail)) {
      setLocalError('Please enter a valid corporate email address.');
      return;
    }
    if (!trimmedPassword) {
      setLocalError('Please enter your password or passkey.');
      return;
    }

    setLocalError('');
    setIsSubmitting(true);

    // Persist Remember Me preference safely
    try {
      if (rememberMe) {
        localStorage.setItem('kiaan_remember_me', 'true');
        localStorage.setItem('kiaan_remembered_email', trimmedEmail);
      } else {
        localStorage.removeItem('kiaan_remember_me');
        localStorage.removeItem('kiaan_remembered_email');
      }
    } catch {
      // Ignore storage errors
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        if (onSubmit) {
          onSubmit(e);
        }
      }, 320);
    }, 350);
  };

  const handleDemoLogin = () => {
    if (isSubmitting || isSuccess) return;
    if (onEmailChange) onEmailChange('admin@kiaantechnology.com');
    if (onPasswordChange) onPasswordChange('admin123');
    setLocalError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        if (onSubmit) {
          onSubmit({ preventDefault: () => {} });
        }
      }, 320);
    }, 300);
  };

  const handleRecoverySubmit = (e) => {
    e.preventDefault();
    const target = recoveryEmail.trim();
    if (!target || !validateEmail(target)) {
      setLocalError('Enter a valid email address to receive recovery instructions.');
      return;
    }
    setLocalError('');
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setRecoverySent(true);
    }, 400);
  };

  const activeError = localError || errorMessage;

  return (
    <div className="kiaan-login-page">
      {/* LEFT PANEL — White Enterprise Technology Branding */}
      <aside className="kiaan-login-brand-panel" aria-label="Kiaan Technology Overview">
        <div
          className="kiaan-login-white-bg"
          style={{ backgroundImage: `url(${loginBgWhite})` }}
          aria-hidden="true"
        />
        <div className="kiaan-login-white-overlay" aria-hidden="true" />

        <div className="kiaan-login-brand-inner">
          {/* Top Branding */}
          <div className="kiaan-login-brand-header">
            <a
              href="#"
              className="kiaan-login-logo-link"
              onClick={(e) => {
                e.preventDefault();
                if (onBackToStorefront) onBackToStorefront();
              }}
              aria-label="Return to Kiaan Technology Storefront"
            >
              <img
                src={kiaanLogo}
                alt="Kiaan Technology Logo"
                className="kiaan-login-logo-img"
              />
              <div className="kiaan-login-logo-text">
                <span className="kiaan-login-logo-primary">KIAAN</span>
                <span className="kiaan-login-logo-secondary">TECHNOLOGY</span>
              </div>
            </a>

            <span className="kiaan-login-env-badge">
              <span className="kiaan-login-env-dot" />
              Enterprise Workspace
            </span>
          </div>

          {/* Main Headline & Supporting Content */}
          <div className="kiaan-login-editorial-body">
            <div className="kiaan-login-hero-copy">
              <h1 className="kiaan-login-headline">
                Power Your Business
                <span className="kiaan-login-headline-line2">
                  with <span className="kiaan-login-headline-accent">Smarter Technology.</span>
                </span>
              </h1>
              <p className="kiaan-login-supporting-text">
                One ecosystem. Multiple business solutions. Complete control over your operations.
              </p>
            </div>

            {/* Three Value Proposition Cards */}
            <div className="kiaan-login-pillars" aria-label="Business Value Propositions">
              <div className="kiaan-login-pillar-row">
                <div className="kiaan-login-pillar-icon" aria-hidden="true">
                  <Layers size={17} strokeWidth={1.85} />
                </div>
                <div className="kiaan-login-pillar-copy">
                  <h2 className="kiaan-login-pillar-title">Complete Business Solutions</h2>
                  <p className="kiaan-login-pillar-desc">
                    Manage your business operations with integrated software solutions designed for real-world business needs.
                  </p>
                </div>
              </div>

              <div className="kiaan-login-pillar-row">
                <div className="kiaan-login-pillar-icon" aria-hidden="true">
                  <ShieldCheck size={17} strokeWidth={1.85} />
                </div>
                <div className="kiaan-login-pillar-copy">
                  <h2 className="kiaan-login-pillar-title">Secure &amp; Scalable Technology</h2>
                  <p className="kiaan-login-pillar-desc">
                    Flexible, reliable and secure software infrastructure designed to grow with your business.
                  </p>
                </div>
              </div>

              <div className="kiaan-login-pillar-row">
                <div className="kiaan-login-pillar-icon" aria-hidden="true">
                  <TrendingUp size={17} strokeWidth={1.85} />
                </div>
                <div className="kiaan-login-pillar-copy">
                  <h2 className="kiaan-login-pillar-title">Built for Long-Term Growth</h2>
                  <p className="kiaan-login-pillar-desc">
                    Take control of your technology with flexible deployment, software ownership and customization options.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Trust & Differentiation Section */}
          <div className="kiaan-login-brand-footer">
            <div className="kiaan-login-trust-bar" aria-label="Business Differentiators">
              <span>Enterprise Software Solutions</span>
              <span className="kiaan-trust-sep" aria-hidden="true">·</span>
              <span>Self-Hosted Deployment</span>
              <span className="kiaan-trust-sep" aria-hidden="true">·</span>
              <span>Source Code Availability</span>
            </div>
          </div>
        </div>
      </aside>

      {/* RIGHT PANEL — Enterprise Authentication Portal */}
      <main className="kiaan-login-form-panel">
        <div className="kiaan-login-form-container">
          {/* Top Navigation */}
          <div className="kiaan-login-top-bar">
            <button
              type="button"
              className="kiaan-login-back-btn"
              onClick={onBackToStorefront}
            >
              <ArrowLeft size={14} />
              <span>Return to Storefront</span>
            </button>
          </div>

          <div className="kiaan-login-card">
            {viewMode === 'login' ? (
              <>
                <div className="kiaan-login-card-header">
                  <h2 className="kiaan-login-form-title">Sign In to Your Account</h2>
                  <p className="kiaan-login-form-subtitle">
                    Enter your credentials to access your enterprise workspace.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="kiaan-login-form" noValidate>
                  {activeError && (
                    <div className="kiaan-login-alert kiaan-login-alert-error" role="alert" aria-live="polite">
                      <Info size={16} className="shrink-0" />
                      <span>{activeError}</span>
                    </div>
                  )}

                  {isSuccess && (
                    <div className="kiaan-login-alert kiaan-login-alert-success" role="status" aria-live="polite">
                      <CheckCircle2 size={16} className="shrink-0" />
                      <span>Authenticated — Redirecting to your workspace...</span>
                    </div>
                  )}

                  {/* Email Address */}
                  <div className="kiaan-login-field">
                    <label htmlFor="kiaan-login-email" className="kiaan-login-label">
                      Email Address
                    </label>
                    <div className="kiaan-login-input-wrap">
                      <Mail size={16} className="kiaan-login-input-icon" aria-hidden="true" />
                      <input
                        id="kiaan-login-email"
                        type="email"
                        autoComplete="email"
                        className="kiaan-login-input"
                        value={email}
                        onChange={(e) => {
                          if (localError) setLocalError('');
                          onEmailChange(e.target.value);
                        }}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(activeError && !validateEmail(email || ''))}
                        disabled={isSubmitting || isSuccess}
                        required
                      />
                    </div>
                  </div>

                  {/* Password with Show/Hide Toggle */}
                  <div className="kiaan-login-field">
                    <label htmlFor="kiaan-login-password" className="kiaan-login-label">
                      Password
                    </label>
                    <div className="kiaan-login-input-wrap">
                      <Lock size={16} className="kiaan-login-input-icon" aria-hidden="true" />
                      <input
                        id="kiaan-login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        className="kiaan-login-input kiaan-login-input-password"
                        value={password}
                        onChange={(e) => {
                          if (localError) setLocalError('');
                          onPasswordChange(e.target.value);
                        }}
                        placeholder="Enter your password"
                        aria-invalid={Boolean(activeError && !(password || '').trim())}
                        disabled={isSubmitting || isSuccess}
                        required
                      />
                      <button
                        type="button"
                        className="kiaan-login-toggle-pw"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        disabled={isSubmitting || isSuccess}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="kiaan-login-options-row">
                    <label className="kiaan-login-checkbox-label">
                      <input
                        type="checkbox"
                        className="kiaan-login-checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        disabled={isSubmitting || isSuccess}
                      />
                      <span>Remember Me</span>
                    </label>
                    <button
                      type="button"
                      className="kiaan-login-forgot-link"
                      onClick={() => {
                        setLocalError('');
                        setRecoverySent(false);
                        setRecoveryEmail(email || '');
                        setViewMode('forgot');
                      }}
                    >
                      Forgot Password?
                    </button>
                  </div>

                  {/* Primary Sign In Button */}
                  <button
                    type="submit"
                    className="kiaan-login-submit-btn"
                    disabled={isSubmitting || isSuccess}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="kiaan-spin" />
                        <span>Signing In...</span>
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Signed In</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  {/* Demo Login Buttons */}
                  <div className="kiaan-login-demo-section">
                    <div className="kiaan-login-demo-divider">
                      <span>Quick Demo Access</span>
                    </div>
                    <div className={`kiaan-login-demo-grid ${onDemoCustomerLogin ? 'two-cols' : ''}`}>
                      <button
                        type="button"
                        className="kiaan-login-demo-btn"
                        onClick={handleDemoLogin}
                        disabled={isSubmitting || isSuccess}
                      >
                        <span className="kiaan-demo-icon-box" aria-hidden="true">
                          <ShieldCheck size={15} />
                        </span>
                        <span className="kiaan-demo-btn-text">
                          <strong>Demo Admin</strong>
                          <small>Console</small>
                        </span>
                      </button>
                      {onDemoCustomerLogin && (
                        <button
                          type="button"
                          className="kiaan-login-demo-btn"
                          onClick={() => {
                            if (isSubmitting || isSuccess) return;
                            onDemoCustomerLogin();
                          }}
                          disabled={isSubmitting || isSuccess}
                        >
                          <span className="kiaan-demo-icon-box" aria-hidden="true">
                            <User size={15} />
                          </span>
                          <span className="kiaan-demo-btn-text">
                            <strong>Demo Customer</strong>
                            <small>Portal</small>
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </>
            ) : (
              /* Forgot Password Recovery Flow */
              <div className="kiaan-login-forgot-view">
                <div className="kiaan-login-card-header">
                  <h2 className="kiaan-login-form-title">Reset Your Password</h2>
                  <p className="kiaan-login-form-subtitle">
                    Enter your registered corporate email to receive recovery instructions from your Kiaan workspace administrator.
                  </p>
                </div>

                {recoverySent ? (
                  <div className="kiaan-login-recovery-done">
                    <div className="kiaan-login-alert kiaan-login-alert-success" role="status">
                      <CheckCircle2 size={16} className="shrink-0" />
                      <span>
                        Recovery instructions queued for <strong>{recoveryEmail}</strong>. For immediate local workspace preview, use <strong>Demo Admin</strong> or contact <strong>support@kiaantechnology.com</strong>.
                      </span>
                    </div>
                    <button
                      type="button"
                      className="kiaan-login-submit-btn"
                      onClick={() => {
                        setViewMode('login');
                        setLocalError('');
                      }}
                    >
                      <ArrowLeft size={16} />
                      <span>Back to Sign In</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRecoverySubmit} className="kiaan-login-form" noValidate>
                    {activeError && (
                      <div className="kiaan-login-alert kiaan-login-alert-error" role="alert">
                        <Info size={16} className="shrink-0" />
                        <span>{activeError}</span>
                      </div>
                    )}

                    <div className="kiaan-login-field">
                      <label htmlFor="kiaan-recovery-email" className="kiaan-login-label">
                        Corporate Email Address
                      </label>
                      <div className="kiaan-login-input-wrap">
                        <Mail size={16} className="kiaan-login-input-icon" aria-hidden="true" />
                        <input
                          id="kiaan-recovery-email"
                          type="email"
                          autoComplete="email"
                          className="kiaan-login-input"
                          value={recoveryEmail}
                          onChange={(e) => {
                            if (localError) setLocalError('');
                            setRecoveryEmail(e.target.value);
                          }}
                          placeholder="name@company.com"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="kiaan-login-submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="kiaan-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Recovery Instructions</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="kiaan-login-secondary-btn"
                      onClick={() => {
                        setViewMode('login');
                        setLocalError('');
                      }}
                    >
                      <ArrowLeft size={15} />
                      <span>Back to Sign In</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Terms & Privacy Policy Links */}
            <div className="kiaan-login-legal-footer">
              <span>By signing in, you agree to our </span>
              <button
                type="button"
                className="kiaan-login-legal-link"
                onClick={() => setLegalModal('terms')}
              >
                Terms of Service
              </button>
              <span> &amp; </span>
              <button
                type="button"
                className="kiaan-login-legal-link"
                onClick={() => setLegalModal('privacy')}
              >
                Privacy Policy
              </button>
              <span>.</span>
            </div>
          </div>
        </div>
      </main>

      {/* Lightweight Legal Info Modal for Terms & Privacy Policy */}
      {legalModal && (
        <div
          className="kiaan-legal-backdrop"
          onClick={() => setLegalModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="kiaan-legal-title"
        >
          <div className="kiaan-legal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="kiaan-legal-header">
              <h3 id="kiaan-legal-title">
                {legalModal === 'terms' ? 'Kiaan Technology — Terms of Service' : 'Kiaan Technology — Privacy Policy'}
              </h3>
              <button
                type="button"
                className="kiaan-legal-close"
                onClick={() => setLegalModal(null)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <div className="kiaan-legal-body">
              {legalModal === 'terms' ? (
                <p>
                  Access to Kiaan Technology enterprise workspaces, software licenses, and administrative consoles is governed by your organization&apos;s Master Software License Agreement. Unauthorized access or credential sharing is prohibited.
                </p>
              ) : (
                <p>
                  Kiaan Technology Pvt. Ltd. processes authentication metadata strictly for session security, audit logging, and license verification. Credentials are encrypted in transit and never shared with third-party advertisers.
                </p>
              )}
            </div>
            <div className="kiaan-legal-actions">
              <button
                type="button"
                className="kiaan-login-submit-btn"
                onClick={() => setLegalModal(null)}
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
