import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles, Mail, Lock, User as UserIcon, Eye, EyeOff,
  ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const { login, signup, isLoading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/home';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (isSignUp) {
      if (!name.trim()) {
        setErrorMessage('Please enter your full name');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match');
        return;
      }
      const res = await signup(name, email, password);
      if (res.success) {
        showToast('Welcome to Insights Nexsus Pro!', 'success');
        navigate(redirectPath, { replace: true });
      } else {
        setErrorMessage(res.error || 'Signup failed');
      }
    } else {
      const res = await login(email, password, rememberMe);
      if (res.success) {
        showToast('Signed in successfully!', 'success');
        navigate(redirectPath, { replace: true });
      } else {
        setErrorMessage(res.error || 'Invalid credentials');
      }
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
    showToast('Password reset link sent to your email!', 'info');
  };

  return (
    <div className="auth-page">
      {/* Background with interior design aesthetic */}
      <div className="auth-bg-overlay" />
      <div className="auth-ambient-orb orb-1" />
      <div className="auth-ambient-orb orb-2" />

      <div className="auth-container">
        {/* Left Side: Brand Showcase */}
        <div className="auth-showcase">
          <div className="auth-brand-badge">
            <div className="logo-box">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="showcase-title">INSIGHTS <span className="gradient-gold-text">NEXSUS PRO</span></h2>
              <p className="showcase-tagline">"Visualize Your Space. Design Your Dream."</p>
            </div>
          </div>

          <div className="showcase-card">
            <div className="showcase-card-image">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85"
                alt="AI Designed Living Room"
              />
              <span className="ai-tag"><Sparkles size={12} /> AI Visualized in Modern Style</span>
            </div>
            <div className="showcase-card-body">
              <h3 className="showcase-feature-title">From Room Photo to Dream Home in Minutes</h3>
              <p className="showcase-feature-desc">
                Upload your real room, pick curated furniture & decor, compare live retailer prices across Amazon, Flipkart, Pepperfry & IKEA, and buy seamlessly with zero markup.
              </p>
              <div className="feature-bullets">
                <div className="bullet-item"><CheckCircle2 size={15} className="bullet-icon" /> Multi-Stage Photorealistic AI Generation</div>
                <div className="bullet-item"><CheckCircle2 size={15} className="bullet-icon" /> Interactive Before/After Comparison Slider</div>
                <div className="bullet-item"><CheckCircle2 size={15} className="bullet-icon" /> Live 5-Retailer Price Comparison & Best Price Alerts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form Card */}
        <div className="auth-card">
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${!isSignUp ? 'auth-tab-active' : ''}`}
              onClick={() => { setIsSignUp(false); setErrorMessage(''); }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-tab ${isSignUp ? 'auth-tab-active' : ''}`}
              onClick={() => { setIsSignUp(true); setErrorMessage(''); }}
            >
              Sign Up
            </button>
          </div>

          <div className="auth-header">
            <h1 className="auth-heading">
              {isSignUp ? 'Create your design account' : 'Welcome back'}
            </h1>
            <p className="auth-subheading">
              {isSignUp
                ? 'Join thousands of homeowners designing dream spaces.'
                : 'Enter your credentials to access your saved rooms & studios.'}
            </p>
          </div>

          {errorMessage && (
            <div className="auth-error-banner">
              <AlertCircle size={16} />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            {isSignUp && (
              <div className="form-group">
                <label htmlFor="auth-name">Full Name</label>
                <div className="input-wrapper">
                  <UserIcon size={17} className="input-icon" />
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="e.g. Alex Rivera"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="auth-email">Email Address</label>
              <div className="input-wrapper">
                <Mail size={17} className="input-icon" />
                <input
                  id="auth-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="auth-password">Password</label>
              <div className="input-wrapper">
                <Lock size={17} className="input-icon" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div className="form-group">
                <label htmlFor="auth-confirm-password">Confirm Password</label>
                <div className="input-wrapper">
                  <Lock size={17} className="input-icon" />
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {!isSignUp && (
              <div className="form-row-between">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me for 30 days</span>
                </label>
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() => { setForgotModalOpen(true); setForgotSent(false); }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="btn-auth-submit"
              disabled={isLoading}
              id="auth-submit-btn"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>{isSignUp ? 'Create Design Account' : 'Sign In to Studio'}</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <div className="auth-footer-disclaimer">
            <span>By proceeding, you agree to our Terms of Service & Privacy Policy.</span>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="modal-backdrop" onClick={() => setForgotModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Reset Your Password</h3>
              <button className="close-btn" onClick={() => setForgotModalOpen(false)}><X size={18} /></button>
            </div>
            {forgotSent ? (
              <div className="forgot-success">
                <CheckCircle2 size={42} className="text-emerald" />
                <h4>Reset Link Dispatched!</h4>
                <p>We've sent password reset instructions to <strong>{forgotEmail}</strong>.</p>
                <button className="btn-auth-submit" onClick={() => setForgotModalOpen(false)}>Back to Sign In</button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="forgot-form">
                <p className="forgot-instruction">
                  Enter your registered email address and we'll send you a secure verification link to choose a new password.
                </p>
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-wrapper">
                    <Mail size={17} className="input-icon" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="btn-auth-submit">Send Reset Link</button>
              </form>
            )}
          </div>
        </div>
      )}

      <style>{`
        .auth-page {
          min-height: 100vh;
          background: #0b132b;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 16px;
          position: relative;
          overflow: hidden;
        }
        .auth-bg-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 10% 20%, rgba(200, 134, 10, 0.08) 0%, transparent 50%),
                      radial-gradient(circle at 90% 80%, rgba(58, 80, 107, 0.25) 0%, transparent 60%);
          pointer-events: none;
        }
        .auth-ambient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .orb-1 {
          width: 380px; height: 380px;
          background: rgba(200, 134, 10, 0.12);
          top: -80px; left: -80px;
        }
        .orb-2 {
          width: 420px; height: 420px;
          background: rgba(28, 37, 65, 0.6);
          bottom: -100px; right: -80px;
        }
        .auth-container {
          position: relative;
          z-index: 10;
          max-width: 1120px;
          width: 100%;
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: 36px;
          align-items: center;
        }
        .auth-showcase {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .auth-brand-badge {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .logo-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b132b;
          box-shadow: 0 4px 18px rgba(200, 134, 10, 0.4);
        }
        .showcase-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.4rem;
          font-weight: 800;
          color: #f4f1ea;
          letter-spacing: 0.04em;
        }
        .showcase-tagline {
          font-size: 0.82rem;
          color: #e8a910;
          font-style: italic;
        }
        .showcase-card {
          background: rgba(17, 26, 54, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(12px);
        }
        .showcase-card-image {
          position: relative;
          height: 220px;
          overflow: hidden;
        }
        .showcase-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ai-tag {
          position: absolute;
          bottom: 14px;
          left: 14px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(11, 19, 43, 0.85);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #fbd561;
          font-size: 0.76rem;
          font-weight: 700;
        }
        .showcase-card-body {
          padding: 22px;
        }
        .showcase-feature-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.15rem;
          color: #f4f1ea;
          margin-bottom: 8px;
        }
        .showcase-feature-desc {
          font-size: 0.84rem;
          color: #94a3b8;
          line-height: 1.55;
          margin-bottom: 18px;
        }
        .feature-bullets {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .bullet-item {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 0.82rem;
          color: #cbd5e1;
          font-weight: 500;
        }
        .bullet-icon {
          color: #86c894;
          flex-shrink: 0;
        }
        .auth-card {
          background: rgba(17, 26, 54, 0.85);
          border: 1px solid rgba(200, 134, 10, 0.3);
          border-radius: 24px;
          padding: 36px 32px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 35px rgba(200, 134, 10, 0.1);
          backdrop-filter: blur(16px);
        }
        .auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: rgba(11, 19, 43, 0.8);
          padding: 4px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 24px;
        }
        .auth-tab {
          padding: 9px;
          border-radius: 7px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .auth-tab-active {
          background: #1c2541;
          color: #e8a910;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }
        .auth-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.45rem;
          color: #f4f1ea;
          margin-bottom: 6px;
        }
        .auth-subheading {
          font-size: 0.84rem;
          color: #94a3b8;
          margin-bottom: 22px;
        }
        .auth-error-banner {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 14px;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #f87171;
          font-size: 0.82rem;
          margin-bottom: 18px;
        }
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: left;
        }
        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #cbd5e1;
        }
        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-icon {
          position: absolute;
          left: 14px;
          color: #64748b;
          pointer-events: none;
        }
        .input-wrapper input {
          width: 100%;
          padding: 11px 14px 11px 40px;
          border-radius: 9px;
          background: rgba(11, 19, 43, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #f4f1ea;
          font-size: 0.88rem;
          outline: none;
          transition: border-color 0.18s ease;
        }
        .input-wrapper input:focus {
          border-color: #e8a910;
          box-shadow: 0 0 0 3px rgba(232, 169, 16, 0.15);
        }
        .eye-toggle-btn {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        .eye-toggle-btn:hover {
          color: #cbd5e1;
        }
        .form-row-between {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.78rem;
        }
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #94a3b8;
          cursor: pointer;
        }
        .forgot-link {
          background: none;
          border: none;
          color: #e8a910;
          cursor: pointer;
          font-size: 0.78rem;
          font-weight: 600;
        }
        .forgot-link:hover {
          text-decoration: underline;
        }
        .btn-auth-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 12px;
          border-radius: 9px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(200, 134, 10, 0.35);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          margin-top: 6px;
        }
        .btn-auth-submit:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 22px rgba(200, 134, 10, 0.45);
        }
        .btn-auth-submit:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .auth-footer-disclaimer {
          margin-top: 18px;
          text-align: center;
          font-size: 0.74rem;
          color: #64748b;
        }

        /* Modal */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(6px);
          z-index: 1200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .modal-content {
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          padding: 28px;
          max-width: 440px;
          width: 100%;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .modal-header h3 {
          font-family: 'Playfair Display', Georgia, serif;
          color: #f4f1ea;
          font-size: 1.25rem;
        }
        .close-btn {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
        }
        .forgot-instruction {
          font-size: 0.82rem;
          color: #94a3b8;
          line-height: 1.5;
          margin-bottom: 16px;
        }
        .forgot-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .forgot-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
          padding: 16px 0;
        }
        .text-emerald { color: #86c894; }

        @media (max-width: 900px) {
          .auth-container {
            grid-template-columns: 1fr;
          }
          .auth-showcase {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
