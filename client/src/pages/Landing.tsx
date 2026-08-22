import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Wand2, Sofa, PiggyBank, Palette, Star, ChevronRight, CheckCircle2 } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';

const features = [
  { icon: Wand2, title: 'AI Design Studio', desc: 'Upload your room photo and watch Gemini AI transform it across 6 stunning design styles in seconds.', color: '#c8860a' },
  { icon: Sofa, title: 'Furniture Discovery', desc: 'Browse 10,000+ curated furniture pieces, filtered by your style profile and budget range.', color: '#6b8f71' },
  { icon: Palette, title: 'Mood Board Builder', desc: 'Drag and drop furniture, colors, and textures onto a digital canvas to visualize your dream space.', color: '#c9848f' },
  { icon: PiggyBank, title: 'Budget Planner', desc: 'Set your total budget and track spending by category. See exactly where every dollar goes.', color: '#60a5fa' },
  { icon: Star, title: 'Style Profiler', desc: 'Take our 5-question AI quiz and get a personalized design style with curated recommendations.', color: '#a78bfa' },
  { icon: Sparkles, title: 'AI Recommendations', desc: "Our AI learns your taste over time and suggests furniture and designs you'll love before you even search.", color: '#f472b6' },
];

const steps = [
  { num: '01', title: 'Take the Style Quiz', desc: 'Answer 5 visual questions and our AI identifies your unique design personality.' },
  { num: '02', title: 'Upload Your Room', desc: 'Share a photo or describe your space, then let AI redesign it in your style.' },
  { num: '03', title: 'Build Your Vision', desc: 'Discover furniture, create mood boards, and track your renovation budget.' },
];

const styleShowcase = [
  { name: 'Modern Minimalist', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80' },
  { name: 'Scandinavian', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80' },
  { name: 'Bohemian', img: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=400&q=80' },
  { name: 'Industrial', img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&q=80' },
  { name: 'Japandi', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80' },
  { name: 'Mid-Century', img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80' },
];

const testimonials = [
  { name: 'Sophia Chen', role: 'Interior Design Enthusiast', avatar: 'SC', text: "Insight Nexus completely changed how I approach home decorating. The AI understood my style immediately and the furniture recommendations were spot-on.", rating: 5 },
  { name: 'Marcus Webb', role: 'Homeowner', avatar: 'MW', text: "I redesigned my entire living room using the Design Studio — saved thousands by visualizing before buying. The budget planner is a game-changer.", rating: 5 },
  { name: 'Aria Patel', role: 'Interior Architect', avatar: 'AP', text: "I recommend this to all my clients now. The mood board tool is incredibly intuitive and the AI design suggestions are genuinely impressive.", rating: 5 },
];

export default function Landing() {
  return (
    <PageLayout>
      {/* ── Hero ──────────────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
        </div>
        <div className="container hero-content">
          <div className="hero-label">
            <Sparkles size={13} />
            AI-Powered Interior Design Platform
          </div>
          <h1 className="hero-headline">
            Design Spaces That
            <br />
            <em className="gradient-text" style={{ fontStyle: 'italic' }}>Inspire & Delight</em>
          </h1>
          <p className="hero-sub">
            Reimagine any room with AI, discover the perfect furniture, and plan your dream renovation — all in one beautiful platform.
          </p>
          <div className="hero-actions">
            <Link to="/planner" className="btn-hero-primary" id="hero-start-cta">
              Start Designing Free
              <ArrowRight size={18} />
            </Link>
            <Link to="/planner" className="btn-hero-secondary" id="hero-studio-cta">
              <Wand2 size={16} />
              Try Design Studio
            </Link>
          </div>
          <div className="hero-trust">
            {['No credit card required', 'Free style quiz', '10,000+ furniture items'].map(t => (
              <span key={t} className="hero-trust-item">
                <CheckCircle2 size={14} style={{ color: 'var(--gold-400)' }} />
                {t}
              </span>
            ))}
          </div>
        </div>
        {/* Floating preview cards */}
        <div className="hero-preview">
          <div className="preview-card preview-card-main">
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80" alt="Modern living room" />
            <div className="preview-card-overlay">
              <span className="preview-badge">Modern Minimalist</span>
              <div className="preview-ai-tag"><Sparkles size={11} /> AI Generated</div>
            </div>
          </div>
          <div className="preview-card preview-card-sm preview-card-a">
            <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=300&q=80" alt="Bedroom" />
            <div className="preview-card-overlay"><span className="preview-badge">Japandi</span></div>
          </div>
          <div className="preview-card preview-card-sm preview-card-b">
            <img src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=300&q=80" alt="Boho room" />
            <div className="preview-card-overlay"><span className="preview-badge">Bohemian</span></div>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────── */}
      <section className="section features-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 64 }}>
            <p className="section-label">Everything You Need</p>
            <h2>Your Complete Design Toolkit</h2>
            <p style={{ marginTop: 16, maxWidth: 520, margin: '16px auto 0' }}>
              From AI-powered room redesigns to budget tracking — every tool you need to create your perfect home.
            </p>
          </div>
          <div className="features-grid">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="feature-card">
                <div className="feature-icon" style={{ background: `${color}22`, color }}>
                  <Icon size={22} />
                </div>
                <h4 className="feature-title">{title}</h4>
                <p className="feature-desc">{desc}</p>
                <a href="#" className="feature-link">
                  Learn more <ChevronRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────── */}
      <section className="section how-section">
        <div className="how-bg" />
        <div className="container">
          <div className="text-center" style={{ marginBottom: 64 }}>
            <p className="section-label">Simple Process</p>
            <h2>From Vision to Reality in 3 Steps</h2>
          </div>
          <div className="steps-grid">
            {steps.map(({ num, title, desc }) => (
              <div key={num} className="step-card">
                <div className="step-num gradient-text">{num}</div>
                <h3 className="step-title">{title}</h3>
                <p className="step-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Style Gallery ─────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p className="section-label">6 Design Styles</p>
              <h2>Find Your Aesthetic</h2>
            </div>
            <Link to="/planner" className="btn-outline-gold">
              Take Style Quiz <ArrowRight size={14} />
            </Link>
          </div>
          <div className="styles-scroll">
            {styleShowcase.map(({ name, img }) => (
              <div key={name} className="style-card">
                <img src={img} alt={name} className="style-img" />
                <div className="style-overlay">
                  <span className="style-name">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────── */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <p className="section-label">Loved By Designers</p>
            <h2>What Our Users Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(({ name, role, avatar, text, rating }) => (
              <div key={name} className="testimonial-card glass-card">
                <div className="testimonial-stars">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={14} fill="var(--gold-400)" color="var(--gold-400)" />
                  ))}
                </div>
                <p className="testimonial-text">"{text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{avatar}</div>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 'var(--text-sm)' }}>{name}</p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="cta-banner">
        <div className="cta-bg" />
        <div className="container cta-content">
          <Sparkles size={40} style={{ color: 'var(--gold-300)', marginBottom: 24 }} />
          <h2 style={{ fontSize: 'var(--text-5xl)', marginBottom: 16 }}>
            Ready to Transform Your Space?
          </h2>
          <p style={{ maxWidth: 480, margin: '0 auto 40px', fontSize: 'var(--text-lg)' }}>
            Join thousands of homeowners designing their dream interiors with AI.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/planner" className="btn-hero-primary" id="cta-start-btn" style={{ fontSize: 'var(--text-lg)', padding: '18px 40px' }}>
              Start Free Today <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 48px;
          overflow: hidden;
          padding: 120px 0 80px;
        }
        .hero-section > .container { padding: 0 0 0 max(24px, calc((100vw - 1280px) / 2 + 24px)); }
        .hero-bg { position: absolute; inset: 0; pointer-events: none; }
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.35;
        }
        .hero-orb-1 { width: 600px; height: 600px; background: radial-gradient(circle, #c8860a55, transparent); top: -100px; left: -100px; }
        .hero-orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, #6b8f7155, transparent); bottom: 0; left: 40%; }
        .hero-orb-3 { width: 300px; height: 300px; background: radial-gradient(circle, #c9848f44, transparent); top: 20%; right: 10%; }
        .hero-content { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 24px; }
        .hero-label {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(232, 169, 16, 0.12);
          border: 1px solid var(--border-gold);
          color: var(--gold-300);
          font-size: var(--text-xs); font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          padding: 8px 16px; border-radius: var(--radius-full);
          width: fit-content;
        }
        .hero-headline { font-size: clamp(2.5rem, 5vw, 4.5rem); line-height: 1.1; }
        .hero-sub { font-size: var(--text-lg); max-width: 480px; line-height: 1.7; }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .btn-hero-primary {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--gradient-gold);
          color: #1a1000; font-weight: 700;
          padding: 16px 32px; border-radius: var(--radius-lg);
          font-size: var(--text-base); text-decoration: none;
          transition: all var(--transition-base);
          box-shadow: var(--shadow-gold);
        }
        .btn-hero-primary:hover { transform: translateY(-2px); filter: brightness(1.08); box-shadow: 0 0 40px rgba(232,169,16,0.35); color: #1a1000; }
        .btn-hero-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--bg-card);
          color: var(--text-primary); font-weight: 500;
          padding: 16px 28px; border-radius: var(--radius-lg);
          font-size: var(--text-base); text-decoration: none;
          border: 1px solid var(--border-medium);
          transition: all var(--transition-base);
          backdrop-filter: var(--glass-blur);
        }
        .btn-hero-secondary:hover { border-color: var(--gold-400); color: var(--gold-300); transform: translateY(-1px); }
        .hero-trust { display: flex; gap: 24px; flex-wrap: wrap; }
        .hero-trust-item { display: flex; align-items: center; gap: 6px; font-size: var(--text-sm); color: var(--text-muted); }

        /* Preview Cards */
        .hero-preview {
          position: relative;
          min-height: 480px;
          padding-right: max(24px, calc((100vw - 1280px) / 2 + 24px));
        }
        .preview-card {
          position: absolute;
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-xl);
          border: 1px solid var(--border-medium);
        }
        .preview-card img { width: 100%; height: 100%; object-fit: cover; }
        .preview-card-main { width: 360px; height: 300px; top: 40px; left: 40px; animation: float 4s ease-in-out infinite; }
        .preview-card-sm { width: 180px; height: 160px; }
        .preview-card-a { top: 20px; right: 24px; animation: float 4s ease-in-out 1s infinite; }
        .preview-card-b { bottom: 60px; left: 80px; animation: float 4s ease-in-out 0.5s infinite; }
        .preview-card-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%);
          display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start;
          padding: 16px; gap: 6px;
        }
        .preview-badge {
          background: var(--gradient-gold); color: #1a1000;
          font-size: 10px; font-weight: 700; letter-spacing: 0.06em;
          padding: 4px 10px; border-radius: var(--radius-full); text-transform: uppercase;
        }
        .preview-ai-tag {
          display: flex; align-items: center; gap: 4px;
          background: rgba(255,255,255,0.15); backdrop-filter: blur(8px);
          color: white; font-size: 10px; font-weight: 600;
          padding: 3px 8px; border-radius: var(--radius-full);
          border: 1px solid rgba(255,255,255,0.2);
        }

        /* Features */
        .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .feature-card {
          background: var(--glass-bg); backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-xl); padding: 28px;
          transition: all var(--transition-base);
        }
        .feature-card:hover { transform: translateY(-4px); border-color: var(--border-gold); box-shadow: var(--shadow-lg); }
        .feature-icon { width: 48px; height: 48px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
        .feature-title { font-size: var(--text-lg); font-family: var(--font-display); margin-bottom: 10px; }
        .feature-desc { font-size: var(--text-sm); color: var(--text-muted); line-height: 1.6; margin-bottom: 16px; }
        .feature-link { display: inline-flex; align-items: center; gap: 4px; font-size: var(--text-sm); font-weight: 600; color: var(--gold-400); text-decoration: none; transition: gap var(--transition-fast), color var(--transition-fast); }
        .feature-link:hover { gap: 8px; color: var(--gold-300); }

        /* How It Works */
        .how-section { position: relative; }
        .how-bg {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(200,134,10,0.04) 50%, transparent 100%);
          pointer-events: none;
        }
        .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; position: relative; }
        .steps-grid::before {
          content: '';
          position: absolute; top: 28px; left: calc(16.6% + 24px); right: calc(16.6% + 24px);
          height: 1px; background: linear-gradient(90deg, var(--gold-500), var(--gold-300), var(--gold-500));
          opacity: 0.3;
        }
        .step-card { text-align: center; }
        .step-num { font-family: var(--font-display); font-size: var(--text-5xl); font-weight: 800; line-height: 1; margin-bottom: 20px; }
        .step-title { font-size: var(--text-xl); margin-bottom: 12px; }
        .step-desc { font-size: var(--text-sm); color: var(--text-muted); line-height: 1.7; }

        /* Styles Gallery */
        .styles-scroll { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
        .style-card { position: relative; border-radius: var(--radius-lg); overflow: hidden; aspect-ratio: 3/4; cursor: pointer; }
        .style-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .style-card:hover .style-img { transform: scale(1.06); }
        .style-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%);
          display: flex; align-items: flex-end; padding: 16px;
        }
        .style-name { font-family: var(--font-display); font-size: var(--text-sm); font-weight: 600; color: white; }
        .btn-outline-gold {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid var(--border-gold);
          color: var(--gold-300); font-size: var(--text-sm); font-weight: 600;
          padding: 10px 20px; border-radius: var(--radius-md);
          text-decoration: none; transition: all var(--transition-fast);
          white-space: nowrap;
        }
        .btn-outline-gold:hover { background: rgba(232,169,16,0.1); color: var(--gold-200); }

        /* Testimonials */
        .testimonials-section { background: transparent; }
        .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .testimonial-card { padding: 28px; }
        .testimonial-stars { display: flex; gap: 4px; margin-bottom: 16px; }
        .testimonial-text { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.7; margin-bottom: 20px; font-style: italic; }
        .testimonial-author { display: flex; align-items: center; gap: 12px; }
        .testimonial-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--gradient-gold);
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: var(--text-sm); color: #1a1000; flex-shrink: 0;
        }

        /* CTA Banner */
        .cta-banner {
          position: relative; text-align: center;
          padding: 120px 24px; overflow: hidden;
        }
        .cta-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at center, rgba(200,134,10,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-content { position: relative; z-index: 1; }

        /* Responsive */
        @media (max-width: 1100px) {
          .hero-section { grid-template-columns: 1fr; padding: 120px 0 60px; }
          .hero-section > .container { padding: 0 24px; }
          .hero-preview { display: none; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .styles-scroll { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
          .features-grid { grid-template-columns: 1fr; }
          .steps-grid { grid-template-columns: 1fr; }
          .steps-grid::before { display: none; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .styles-scroll { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </PageLayout>
  );
}
