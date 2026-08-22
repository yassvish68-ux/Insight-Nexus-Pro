import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User as UserIcon, ShieldCheck, LogOut,
  FolderHeart, Save, CheckCircle2
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import { useAuth } from '../context/AuthContext';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';
import { interiorStyles } from '../data/catalog';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { savedDesigns, budgetTier, setBudgetTier } = useDesign();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [styleProfile, setStyleProfile] = useState(user?.styleProfile || 'Modern');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, styleProfile });
    showToast('Profile updated successfully!', 'success');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <PageLayout>
      <div className="profile-page container">
        <div className="profile-header">
          <div className="user-avatar-large">
            <span>{user?.avatar || (user?.name ? user.name.slice(0, 2).toUpperCase() : 'ME')}</span>
          </div>
          <div>
            <h1 className="profile-name">{user?.name || 'My Account'}</h1>
            <p className="profile-email">{user?.email || 'Account Member'}</p>
            <div className="profile-verified-badge">
              <ShieldCheck size={14} />
              <span>Verified Insights Nexsus Pro Member</span>
            </div>
          </div>
        </div>

        <div className="profile-grid">
          {/* Left Settings Form */}
          <div className="profile-card">
            <h3 className="card-title">
              <UserIcon size={18} className="text-gold" />
              <span>Account & Style Preferences</span>
            </h3>

            <form onSubmit={handleSaveProfile} className="profile-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="profile-input"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="profile-input input-disabled"
                />
              </div>

              <div className="form-group">
                <label>Preferred Interior Style</label>
                <select
                  value={styleProfile}
                  onChange={e => setStyleProfile(e.target.value)}
                  className="profile-select"
                >
                  {interiorStyles.map(s => (
                    <option key={s.id} value={s.name}>{s.name} ({s.tagline.slice(0, 30)}...)</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Default Budget Tier</label>
                <select
                  value={budgetTier}
                  onChange={e => setBudgetTier(e.target.value)}
                  className="profile-select"
                >
                  {['₹10,000 – ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000+'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save-profile">
                  <Save size={16} />
                  <span>Save Preferences</span>
                </button>
                <button type="button" className="btn-logout-alt" onClick={handleLogout}>
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Summary Statistics */}
          <div className="profile-sidebar-card">
            <h3 className="card-title">
              <FolderHeart size={18} className="text-gold" />
              <span>Design Activity Summary</span>
            </h3>

            <div className="activity-stats-list">
              <div className="activity-stat-row">
                <span>Saved Room Visualizations:</span>
                <strong>{savedDesigns.length}</strong>
              </div>
              <div className="activity-stat-row">
                <span>Estimated Portfolio Budget:</span>
                <strong>₹{savedDesigns.reduce((acc, d) => acc + d.estimatedCost.total, 0).toLocaleString('en-IN')}</strong>
              </div>
              <div className="activity-stat-row">
                <span>Default Currency:</span>
                <strong>INR (₹)</strong>
              </div>
              <div className="activity-stat-row">
                <span>AI Rendering Mode:</span>
                <strong className="text-emerald">High-Definition Generative</strong>
              </div>
            </div>

            <div className="profile-tip-box">
              <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
              <p>Your style preferences will automatically pre-populate the Design Studio on each new room upload.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-page {
          padding-top: 36px;
          padding-bottom: 80px;
          display: flex;
          flex-direction: column;
          gap: 36px;
        }
        .profile-header {
          display: flex;
          align-items: center;
          gap: 20px;
          background: #111a36;
          border: 1px solid rgba(200, 134, 10, 0.3);
          border-radius: 20px;
          padding: 28px;
        }
        .user-avatar-large {
          width: 72px;
          height: 72px;
          border-radius: 16px;
          background: linear-gradient(135deg, #1c2541 0%, #3a506b 100%);
          border: 2px solid #e8a910;
          color: #e8a910;
          font-size: 1.8rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .profile-name {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.6rem;
          color: #f4f1ea;
        }
        .profile-email {
          font-size: 0.88rem;
          color: #94a3b8;
          margin-bottom: 6px;
        }
        .profile-verified-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.74rem;
          color: #86c894;
          background: rgba(107, 143, 113, 0.15);
          padding: 3px 10px;
          border-radius: 999px;
        }
        .profile-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 28px;
        }
        .profile-card, .profile-sidebar-card {
          background: rgba(17, 26, 54, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 26px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .card-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.2rem;
          color: #f4f1ea;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .profile-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-group label {
          font-size: 0.8rem;
          color: #cbd5e1;
          font-weight: 600;
        }
        .profile-input, .profile-select {
          padding: 11px 14px;
          background: #0b132b;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9px;
          color: #f4f1ea;
          font-size: 0.88rem;
          outline: none;
        }
        .profile-input:focus, .profile-select:focus {
          border-color: #e8a910;
        }
        .input-disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .form-actions {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }
        .btn-save-profile {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 11px 22px;
          border-radius: 9px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-weight: 800;
          font-size: 0.88rem;
          cursor: pointer;
        }
        .btn-logout-alt {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 11px 18px;
          border-radius: 9px;
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #f87171;
          font-weight: 600;
          font-size: 0.88rem;
          cursor: pointer;
        }
        .activity-stats-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: rgba(11, 19, 43, 0.6);
          padding: 16px;
          border-radius: 12px;
        }
        .activity-stat-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          color: #94a3b8;
        }
        .activity-stat-row strong { color: #f4f1ea; }
        .profile-tip-box {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: rgba(200, 134, 10, 0.1);
          border: 1px solid rgba(200, 134, 10, 0.25);
          border-radius: 10px;
          padding: 14px;
          font-size: 0.8rem;
          color: #cbd5e1;
          line-height: 1.45;
        }

        @media (max-width: 860px) {
          .profile-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageLayout>
  );
}
