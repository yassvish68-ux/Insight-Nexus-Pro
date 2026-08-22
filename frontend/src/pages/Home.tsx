import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles, Wand2, ArrowRight, FolderHeart, ShoppingBag,
  TrendingUp, ShieldCheck, Plus, Eye, Edit3, Trash2, Star
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import { useAuth } from '../context/AuthContext';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';
import { furnitureCatalog, interiorStyles } from '../data/catalog';

export default function Home() {
  const { user } = useAuth();
  const { savedDesigns, deleteSavedDesign, setCurrentDesign, addFurniture } = useDesign();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleViewDesign = (design: typeof savedDesigns[0]) => {
    setCurrentDesign(design);
    navigate('/design-result');
  };

  const handleEditDesign = (design: typeof savedDesigns[0]) => {
    setCurrentDesign(design);
    navigate('/design-studio');
  };

  const handleDelete = (id: string, name: string) => {
    deleteSavedDesign(id);
    showToast(`Removed "${name}" from saved designs.`, 'info');
  };

  const handleQuickAddFurniture = (item: typeof furnitureCatalog[0]) => {
    addFurniture(item);
    showToast(`Added ${item.name} to Design Studio!`, 'success');
  };

  return (
    <PageLayout>
      <div className="home-page container">
        {/* Hero Welcome Banner */}
        <section className="home-hero">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>AI Interior Design & E-Commerce Engine</span>
            </div>
            <h1 className="hero-title">
              Welcome back, <span className="gradient-gold-text">{user?.name || 'Designer'}</span>!
            </h1>
            <p className="hero-subtitle">
              Ready to reimagine your living space? Upload a photo of any room, customize styles & furnishings, and generate a photorealistic redesign with live retailer pricing.
            </p>

            <div className="hero-ctas">
              <Link to="/design-studio" className="btn-primary-hero" id="home-start-studio-cta">
                <Wand2 size={18} />
                <span>Launch Design Studio</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/my-designs" className="btn-secondary-hero">
                <FolderHeart size={17} />
                <span>View Saved ({savedDesigns.length})</span>
              </Link>
            </div>
          </div>

          {/* Hero Side Graphic Card */}
          <div className="hero-graphic-card">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85"
              alt="Dream living room"
              className="graphic-img"
            />
            <div className="graphic-overlay">
              <div className="graphic-pill"><Sparkles size={12} /> AI Visualized in Modern Style</div>
              <div className="graphic-stats-row">
                <div>
                  <small>Est. Budget</small>
                  <strong>₹63,498</strong>
                </div>
                <div>
                  <small>Retailer Savings</small>
                  <strong className="text-emerald">₹5,080 Saved</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5-Step Journey Visualizer */}
        <section className="journey-section">
          <div className="section-header-compact">
            <h2 className="section-title-sm">How Insights Nexsus Pro Works</h2>
            <span className="step-tagline">5 seamless steps from photo to purchase</span>
          </div>

          <div className="journey-steps-grid">
            {[
              { num: '01', title: 'Upload Room', desc: 'Drag & drop real photo of your bedroom, living or office.' },
              { num: '02', title: 'Choose Style', desc: 'Select from Modern, Minimalist, Scandinavian, Luxury & more.' },
              { num: '03', title: 'Pick Products', desc: 'Select curated sofas, tables, lamps, rugs, and artworks.' },
              { num: '04', title: 'AI Redesign', desc: 'Generate high-res photorealistic visual room concepts.' },
              { num: '05', title: 'Compare & Buy', desc: 'Pick the lowest price from Amazon, Pepperfry, Flipkart or IKEA.' },
            ].map((step, idx) => (
              <div key={step.num} className="journey-card">
                <div className="journey-num-badge">{step.num}</div>
                <h3 className="journey-title">{step.title}</h3>
                <p className="journey-desc">{step.desc}</p>
                {idx < 4 && <div className="journey-arrow">→</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Quick Stats Grid */}
        <section className="stats-row">
          <div className="stat-card">
            <div className="stat-icon-wrap gold-icon"><Wand2 size={22} /></div>
            <div>
              <div className="stat-value">{savedDesigns.length + 3}</div>
              <div className="stat-label">Total AI Visualizations</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrap navy-icon"><FolderHeart size={22} /></div>
            <div>
              <div className="stat-value">{savedDesigns.length}</div>
              <div className="stat-label">Saved Room Projects</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrap emerald-icon"><TrendingUp size={22} /></div>
            <div>
              <div className="stat-value">₹18,400</div>
              <div className="stat-label">Total Retailer Savings</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrap purple-icon"><ShoppingBag size={22} /></div>
            <div>
              <div className="stat-value">5 Leading</div>
              <div className="stat-label">Connected Retailers</div>
            </div>
          </div>
        </section>

        {/* Recent Designs Section */}
        <section className="home-section">
          <div className="section-header-flex">
            <div>
              <h2 className="section-title">Your Recent AI Room Designs</h2>
              <p className="section-subtitle">Resume editing or compare retailer prices for your latest concepts.</p>
            </div>
            <Link to="/my-designs" className="view-all-link">
              <span>View All Saved</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="recent-designs-grid">
            {savedDesigns.slice(0, 3).map((design) => (
              <div key={design.id} className="design-card">
                <div className="design-card-media">
                  <img src={design.generatedImage} alt={design.style} />
                  <div className="style-badge-overlay">{design.style}</div>
                  <div className="room-type-tag">{design.roomType}</div>
                </div>

                <div className="design-card-body">
                  <div className="design-meta-row">
                    <span className="design-date">{new Date(design.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="design-cost">₹{design.estimatedCost.total.toLocaleString('en-IN')}</span>
                  </div>

                  <p className="design-summary-line">
                    {design.selectedFurniture.length} Furniture • {design.selectedDecor.length} Decor Items Placed
                  </p>

                  <div className="design-card-actions">
                    <button
                      type="button"
                      className="btn-action-sm btn-action-primary"
                      onClick={() => handleViewDesign(design)}
                    >
                      <Eye size={14} />
                      <span>View & Compare</span>
                    </button>
                    <button
                      type="button"
                      className="btn-action-sm btn-action-secondary"
                      onClick={() => handleEditDesign(design)}
                      title="Edit in Studio"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn-action-sm btn-action-danger"
                      onClick={() => handleDelete(design.id, design.style)}
                      title="Delete design"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Furniture & Decor Catalog Pickers */}
        <section className="home-section">
          <div className="section-header-flex">
            <div>
              <h2 className="section-title">Trending Furniture & Decor</h2>
              <p className="section-subtitle">Add curated high-rated pieces directly into your studio room design.</p>
            </div>
            <Link to="/design-studio" className="view-all-link">
              <span>Open Full Catalog in Studio</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="featured-products-grid">
            {furnitureCatalog.slice(0, 4).map((item) => (
              <div key={item.id} className="product-showcase-card">
                <div className="product-img-wrapper">
                  <img src={item.imageUrl} alt={item.name} />
                  <span className="cat-badge">{item.category}</span>
                  <div className="best-price-chip">
                    <ShieldCheck size={12} />
                    <span>Best on Pepperfry</span>
                  </div>
                </div>

                <div className="product-details">
                  <div className="product-brand">{item.brand}</div>
                  <h4 className="product-name">{item.name}</h4>
                  <div className="product-rating-row">
                    <div className="rating-pill">
                      <Star size={12} fill="#e8a910" color="#e8a910" />
                      <span>{item.rating}</span>
                    </div>
                    <span className="reviews-count">({item.reviewsCount} reviews)</span>
                  </div>

                  <div className="product-price-action-row">
                    <div>
                      <span className="price-main">₹{item.basePrice.toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      type="button"
                      className="btn-add-product"
                      onClick={() => handleQuickAddFurniture(item)}
                    >
                      <Plus size={15} />
                      <span>Add to Room</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Style Showcase Gallery */}
        <section className="home-section style-palette-section">
          <div className="section-header-compact">
            <h2 className="section-title">Explore Interior Aesthetics</h2>
            <span className="section-subtitle">Pick a signature style to guide your room redesign</span>
          </div>

          <div className="styles-carousel">
            {interiorStyles.slice(0, 4).map((st) => (
              <div key={st.id} className="style-card-compact" onClick={() => navigate('/design-studio')}>
                <img src={st.imageUrl} alt={st.name} />
                <div className="style-card-gradient">
                  <h3>{st.name}</h3>
                  <p>{st.tagline}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        .home-page {
          padding-top: 36px;
          padding-bottom: 72px;
          display: flex;
          flex-direction: column;
          gap: 54px;
        }

        /* Hero */
        .home-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 36px;
          align-items: center;
          background: linear-gradient(135deg, rgba(17, 26, 54, 0.9) 0%, rgba(11, 19, 43, 0.95) 100%);
          border: 1px solid rgba(200, 134, 10, 0.25);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.6);
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(200, 134, 10, 0.12);
          border: 1px solid rgba(200, 134, 10, 0.3);
          color: #fbd561;
          font-size: 0.78rem;
          font-weight: 700;
          margin-bottom: 16px;
        }
        .hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 800;
          color: #f4f1ea;
          line-height: 1.2;
          margin-bottom: 14px;
        }
        .hero-subtitle {
          font-size: 0.95rem;
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 28px;
          max-width: 580px;
        }
        .hero-ctas {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .btn-primary-hero {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 14px 26px;
          border-radius: 12px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          font-weight: 700;
          font-size: 0.95rem;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(200, 134, 10, 0.4);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .btn-primary-hero:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(200, 134, 10, 0.5);
        }
        .btn-secondary-hero {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #f4f1ea;
          font-weight: 600;
          font-size: 0.92rem;
          text-decoration: none;
          transition: all 0.18s ease;
        }
        .btn-secondary-hero:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(200, 134, 10, 0.4);
        }

        .hero-graphic-card {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
        .graphic-img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          display: block;
        }
        .graphic-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(7, 13, 30, 0.95) 0%, rgba(7, 13, 30, 0.2) 60%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 18px;
        }
        .graphic-pill {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(11, 19, 43, 0.85);
          backdrop-filter: blur(8px);
          color: #fbd561;
          font-size: 0.74rem;
          font-weight: 700;
          border: 1px solid rgba(200, 134, 10, 0.35);
        }
        .graphic-stats-row {
          display: flex;
          justify-content: space-between;
          background: rgba(11, 19, 43, 0.85);
          backdrop-filter: blur(8px);
          padding: 10px 16px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .graphic-stats-row small {
          display: block;
          font-size: 0.7rem;
          color: #94a3b8;
        }
        .graphic-stats-row strong {
          font-size: 0.92rem;
          color: #f4f1ea;
        }

        /* Journey */
        .journey-section {
          background: rgba(17, 26, 54, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 28px 32px;
        }
        .section-header-compact {
          margin-bottom: 22px;
        }
        .section-title-sm {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.25rem;
          color: #f4f1ea;
        }
        .step-tagline {
          font-size: 0.8rem;
          color: #e8a910;
        }
        .journey-steps-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
          position: relative;
        }
        .journey-card {
          position: relative;
          background: rgba(11, 19, 43, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          padding: 18px 14px;
        }
        .journey-num-badge {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(200, 134, 10, 0.15);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #e8a910;
          font-weight: 800;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .journey-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #f4f1ea;
          margin-bottom: 6px;
        }
        .journey-desc {
          font-size: 0.76rem;
          color: #94a3b8;
          line-height: 1.45;
        }
        .journey-arrow {
          position: absolute;
          right: -12px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(200, 134, 10, 0.5);
          font-size: 1.1rem;
          font-weight: 800;
          pointer-events: none;
          z-index: 5;
        }

        /* Stats */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .stat-card {
          background: rgba(17, 26, 54, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 10px 24px -8px rgba(0, 0, 0, 0.5);
        }
        .stat-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gold-icon { background: rgba(200, 134, 10, 0.15); color: #e8a910; border: 1px solid rgba(200, 134, 10, 0.3); }
        .navy-icon { background: rgba(58, 80, 107, 0.3); color: #93c5fd; border: 1px solid rgba(58, 80, 107, 0.5); }
        .emerald-icon { background: rgba(107, 143, 113, 0.2); color: #86c894; border: 1px solid rgba(107, 143, 113, 0.4); }
        .purple-icon { background: rgba(167, 139, 250, 0.15); color: #c4b5fd; border: 1px solid rgba(167, 139, 250, 0.3); }
        .stat-value {
          font-size: 1.35rem;
          font-weight: 800;
          color: #f4f1ea;
        }
        .stat-label {
          font-size: 0.76rem;
          color: #94a3b8;
          font-weight: 500;
        }

        /* Section generic */
        .home-section {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }
        .section-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          flex-wrap: wrap;
        }
        .section-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.5rem;
          color: #f4f1ea;
          margin-bottom: 4px;
        }
        .section-subtitle {
          font-size: 0.85rem;
          color: #94a3b8;
        }
        .view-all-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #e8a910;
          font-size: 0.85rem;
          font-weight: 600;
          text-decoration: none;
          transition: gap 0.18s ease;
        }
        .view-all-link:hover {
          gap: 10px;
        }

        /* Recent designs */
        .recent-designs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .design-card {
          background: #111a36;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .design-card:hover {
          transform: translateY(-4px);
          border-color: rgba(200, 134, 10, 0.4);
        }
        .design-card-media {
          position: relative;
          height: 190px;
        }
        .design-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .style-badge-overlay {
          position: absolute;
          top: 12px; left: 12px;
          background: rgba(11, 19, 43, 0.85);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #fbd561;
          font-size: 0.74rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .room-type-tag {
          position: absolute;
          bottom: 12px; right: 12px;
          background: rgba(0, 0, 0, 0.7);
          color: #f4f1ea;
          font-size: 0.72rem;
          padding: 3px 8px;
          border-radius: 6px;
        }
        .design-card-body {
          padding: 18px;
        }
        .design-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .design-date {
          font-size: 0.75rem;
          color: #94a3b8;
        }
        .design-cost {
          font-size: 1rem;
          font-weight: 800;
          color: #e8a910;
        }
        .design-summary-line {
          font-size: 0.8rem;
          color: #cbd5e1;
          margin-bottom: 16px;
        }
        .design-card-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .btn-action-sm {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .btn-action-primary {
          flex: 1;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          font-weight: 700;
        }
        .btn-action-secondary {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
        }
        .btn-action-danger {
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
        }

        /* Products Grid */
        .featured-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .product-showcase-card {
          background: #111a36;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.18s ease;
        }
        .product-showcase-card:hover {
          transform: translateY(-3px);
          border-color: rgba(200, 134, 10, 0.35);
        }
        .product-img-wrapper {
          position: relative;
          height: 180px;
        }
        .product-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .cat-badge {
          position: absolute;
          top: 10px; left: 10px;
          background: rgba(11, 19, 43, 0.85);
          color: #cbd5e1;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 6px;
        }
        .best-price-chip {
          position: absolute;
          bottom: 10px; left: 10px;
          background: rgba(107, 143, 113, 0.9);
          backdrop-filter: blur(6px);
          color: #0b132b;
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .product-details {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .product-brand {
          font-size: 0.72rem;
          color: #e8a910;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .product-name {
          font-size: 0.88rem;
          color: #f4f1ea;
          font-weight: 600;
          margin: 4px 0 8px;
          line-height: 1.35;
          min-height: 38px;
        }
        .product-rating-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 14px;
        }
        .rating-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 700;
          color: #f4f1ea;
        }
        .reviews-count {
          font-size: 0.7rem;
          color: #64748b;
        }
        .product-price-action-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          gap: 8px;
        }
        .price-main {
          font-size: 1.05rem;
          font-weight: 800;
          color: #f4f1ea;
        }
        .btn-add-product {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 12px;
          border-radius: 8px;
          background: rgba(200, 134, 10, 0.15);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #fbd561;
          font-size: 0.76rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .btn-add-product:hover {
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          border-color: transparent;
        }

        /* Styles compact carousel */
        .styles-carousel {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .style-card-compact {
          position: relative;
          height: 170px;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.2s ease;
        }
        .style-card-compact:hover {
          transform: scale(1.02);
          border-color: #e8a910;
        }
        .style-card-compact img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .style-card-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11, 19, 43, 0.95) 0%, rgba(11, 19, 43, 0.3) 60%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 16px;
        }
        .style-card-gradient h3 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.1rem;
          color: #f4f1ea;
        }
        .style-card-gradient p {
          font-size: 0.72rem;
          color: #e8a910;
        }

        @media (max-width: 1024px) {
          .home-hero { grid-template-columns: 1fr; }
          .hero-graphic-card { display: none; }
          .journey-steps-grid { grid-template-columns: 1fr 1fr; }
          .journey-arrow { display: none; }
          .stats-row { grid-template-columns: 1fr 1fr; }
          .recent-designs-grid { grid-template-columns: 1fr 1fr; }
          .featured-products-grid { grid-template-columns: 1fr 1fr; }
          .styles-carousel { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .journey-steps-grid { grid-template-columns: 1fr; }
          .stats-row { grid-template-columns: 1fr; }
          .recent-designs-grid { grid-template-columns: 1fr; }
          .featured-products-grid { grid-template-columns: 1fr; }
          .styles-carousel { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageLayout>
  );
}
