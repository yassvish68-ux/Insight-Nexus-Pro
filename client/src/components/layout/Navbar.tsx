import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles, Wand2, Home, FolderHeart, ShoppingBag, User as UserIcon,
  LogOut, Sun, Moon, Menu, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useDesign } from '../../context/DesignContext';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { selectedFurniture, selectedDecor } = useDesign();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const totalItemsCount = selectedFurniture.reduce((acc, f) => acc + f.quantity, 0)
    + selectedDecor.reduce((acc, d) => acc + d.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/home', label: 'Home', icon: Home },
    { to: '/design-studio', label: 'Design Studio', icon: Wand2 },
    { to: '/my-designs', label: 'My Designs', icon: FolderHeart },
    { to: '/products', label: 'Compare Prices', icon: ShoppingBag, badge: totalItemsCount },
    { to: '/profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo & Tagline */}
          <Link to={isAuthenticated ? '/home' : '/login'} className="navbar-brand">
            <div className="logo-badge">
              <Sparkles size={18} />
            </div>
            <div className="brand-text">
              <span className="brand-title">INSIGHTS <span className="gradient-gold-text">NEXSUS PRO</span></span>
              <span className="brand-tagline">Visualize Your Space. Design Your Dream.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          {isAuthenticated && (
            <nav className="desktop-nav">
              {navLinks.map(({ to, label, icon: Icon, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                  {Boolean(badge) && <span className="nav-count-badge">{badge}</span>}
                </NavLink>
              ))}
            </nav>
          )}

          {/* Right Action Controls */}
          <div className="navbar-actions">
            {/* Theme Toggle */}
            <button
              type="button"
              className="action-icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              id="theme-toggle-btn"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Authenticated user menu or Sign In */}
            {isAuthenticated && user ? (
              <div className="user-profile-actions">
                <Link to="/profile" className="user-avatar-btn" title={user.name}>
                  <span>{user.avatar || 'AR'}</span>
                </Link>
                <button
                  type="button"
                  className="action-icon-btn logout-btn"
                  onClick={handleLogout}
                  title="Logout"
                  id="logout-btn"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-signin-nav">
                Sign In
              </Link>
            )}

            {/* Mobile Menu Hamburger */}
            {isAuthenticated && (
              <button
                type="button"
                className="mobile-hamburger-btn"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Open mobile menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={e => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="brand-text">
                <span className="brand-title">INSIGHTS <span className="gradient-gold-text">NEXSUS PRO</span></span>
              </div>
              <button className="action-icon-btn" onClick={() => setMobileOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="mobile-nav-list">
              {navLinks.map(({ to, label, icon: Icon, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `mobile-nav-item ${isActive ? 'mobile-nav-item-active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                  {Boolean(badge) && <span className="nav-count-badge">{badge}</span>}
                </NavLink>
              ))}
            </div>
            {user && (
              <div className="mobile-drawer-footer">
                <div className="user-info-row">
                  <div className="user-avatar-btn"><span>{user.avatar}</span></div>
                  <div>
                    <div className="user-name">{user.name}</div>
                    <div className="user-email">{user.email}</div>
                  </div>
                </div>
                <button type="button" className="btn-logout-mobile" onClick={handleLogout}>
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 72px;
          z-index: 1000;
          background: rgba(11, 19, 43, 0.75);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.25s ease;
        }
        .navbar-scrolled {
          background: rgba(11, 19, 43, 0.92);
          border-bottom-color: rgba(200, 134, 10, 0.2);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
        }
        .navbar-inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .logo-badge {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b132b;
          box-shadow: 0 4px 14px rgba(200, 134, 10, 0.35);
        }
        .brand-text {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.15rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          color: #f4f1ea;
        }
        .gradient-gold-text {
          background: linear-gradient(135deg, #e8a910 0%, #fbd561 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .brand-tagline {
          font-size: 0.68rem;
          color: #94a3b8;
          letter-spacing: 0.02em;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: 8px;
          color: #94a3b8;
          font-size: 0.88rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.18s ease;
          position: relative;
        }
        .nav-item:hover {
          color: #f4f1ea;
          background: rgba(255, 255, 255, 0.06);
        }
        .nav-item-active {
          color: #e8a910 !important;
          background: rgba(200, 134, 10, 0.12) !important;
          font-weight: 600;
        }
        .nav-count-badge {
          background: #e8a910;
          color: #0b132b;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 999px;
          margin-left: 2px;
        }
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .action-icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .action-icon-btn:hover {
          color: #f4f1ea;
          border-color: rgba(200, 134, 10, 0.4);
          background: rgba(200, 134, 10, 0.08);
        }
        .user-profile-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .user-avatar-btn {
          width: 38px;
          height: 38px;
          border-radius: 9px;
          background: linear-gradient(135deg, #1c2541 0%, #3a506b 100%);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #e8a910;
          font-weight: 700;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: transform 0.18s ease;
        }
        .user-avatar-btn:hover {
          transform: scale(1.05);
        }
        .btn-signin-nav {
          padding: 8px 18px;
          border-radius: 8px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          font-weight: 700;
          font-size: 0.88rem;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(200, 134, 10, 0.3);
        }
        .mobile-hamburger-btn {
          display: none;
          background: none;
          border: none;
          color: #f4f1ea;
          cursor: pointer;
        }

        /* Mobile drawer */
        .mobile-drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(6px);
          z-index: 1100;
        }
        .mobile-drawer {
          position: absolute;
          top: 0; right: 0; bottom: 0;
          width: 290px;
          background: #0b132b;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          padding: 24px;
          display: flex;
          flex-direction: column;
        }
        .mobile-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .mobile-nav-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 18px;
          flex: 1;
        }
        .mobile-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 8px;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.95rem;
        }
        .mobile-nav-item-active {
          color: #e8a910;
          background: rgba(200, 134, 10, 0.12);
        }
        .mobile-drawer-footer {
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .user-info-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }
        .user-name {
          color: #f4f1ea;
          font-weight: 600;
          font-size: 0.9rem;
        }
        .user-email {
          color: #94a3b8;
          font-size: 0.75rem;
        }
        .btn-logout-mobile {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 980px) {
          .desktop-nav { display: none; }
          .mobile-hamburger-btn { display: block; }
        }
      `}</style>
    </>
  );
}
