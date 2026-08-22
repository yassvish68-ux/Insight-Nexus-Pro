import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles, Wand2, ArrowRight, RotateCw, Edit3, Heart,
  ChevronRight, X, Check, Sofa, Palette
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import BeforeAfterSlider from '../components/design/BeforeAfterSlider';
import LoadingSteps from '../components/design/LoadingSteps';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';
import { interiorStyles, furnitureCatalog, decorCatalog } from '../data/catalog';
import { regenerateRoomDesign } from '../services/aiService';

export default function DesignResult() {
  const {
    currentDesign, setCurrentDesign,
    saveDesign, savedDesigns,
    selectedFurniture, selectedDecor,
    selectedStyle, setSelectedStyle,
    addFurniture, removeFurniture,
    addDecor, removeDecor,
  } = useDesign();

  const { showToast } = useToast();
  const navigate = useNavigate();

  // Edit Drawer state
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [regenStep, setRegenStep] = useState(1);
  const [regenLabel, setRegenLabel] = useState('');
  const [activeTab, setActiveTab] = useState<'style' | 'furniture' | 'decor'>('style');

  // Fallback if user navigated directly without generating
  const activeDesign = currentDesign || savedDesigns[0];

  if (!activeDesign) {
    return (
      <PageLayout>
        <div className="container empty-result-state">
          <Wand2 size={48} className="text-gold animate-bounce" />
          <h2>No Design Generated Yet</h2>
          <p>Please enter the Design Studio and upload a room photo to create your first concept.</p>
          <Link to="/design-studio" className="btn-primary-hero">
            <Wand2 size={18} />
            <span>Open Design Studio</span>
          </Link>
        </div>
      </PageLayout>
    );
  }

  const isSaved = savedDesigns.some(d => d.id === activeDesign.id);

  const handleSave = () => {
    saveDesign(activeDesign);
    showToast('Design successfully saved to your collection!', 'success');
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      const refreshed = await regenerateRoomDesign(activeDesign, {
        selectedStyle,
        onProgress: (step, label) => {
          setRegenStep(step);
          setRegenLabel(label);
        },
      });
      setCurrentDesign(refreshed);
      saveDesign(refreshed);
      setIsRegenerating(false);
      showToast('New room variation generated!', 'success');
    } catch (err) {
      setIsRegenerating(false);
      showToast('Regeneration failed. Please try again.', 'error');
    }
  };

  const handleApplyEditAndRegenerate = async () => {
    setIsEditDrawerOpen(false);
    await handleRegenerate();
  };

  return (
    <PageLayout>
      <div className="result-page container">
        {/* Breadcrumb journey */}
        <div className="result-breadcrumb">
          <Link to="/design-studio">1. Studio</Link>
          <ChevronRight size={14} />
          <span className="crumb-active">2. AI Generated Room</span>
          <ChevronRight size={14} />
          <span>3. Compare Prices</span>
          <ChevronRight size={14} />
          <span>4. Purchase</span>
        </div>

        {/* Page Top Header */}
        <div className="result-header-row">
          <div>
            <div className="result-status-pill">
              <Sparkles size={14} />
              <span>Photorealistic AI Visualization</span>
            </div>
            <h1 className="result-heading">Your AI Generated Room</h1>
            <p className="result-subheading">
              Interactive before & after comparison tailored to your selected <strong>{activeDesign.style}</strong> style and curated furniture pieces.
            </p>
          </div>

          <div className="header-action-group">
            <button
              type="button"
              className={`btn-action-outline ${isSaved ? 'btn-saved' : ''}`}
              onClick={handleSave}
            >
              <Heart size={16} fill={isSaved ? '#e8a910' : 'none'} color={isSaved ? '#e8a910' : 'currentColor'} />
              <span>{isSaved ? 'Saved in Collection' : 'Save Design'}</span>
            </button>
            <button
              type="button"
              className="btn-action-outline"
              onClick={handleRegenerate}
              title="Generate another variation"
            >
              <RotateCw size={16} />
              <span>Regenerate</span>
            </button>
            <button
              type="button"
              className="btn-action-outline btn-edit-trigger"
              onClick={() => setIsEditDrawerOpen(true)}
            >
              <Edit3 size={16} />
              <span>Edit Design</span>
            </button>
            <button
              type="button"
              className="btn-next-cta"
              onClick={() => navigate('/products')}
              id="next-compare-prices-btn"
            >
              <span>Next: Compare Prices</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Main 2-Column Presentation Layout */}
        <div className="result-presentation-grid">
          {/* Left Column: Large Before/After Slider Canvas */}
          <div className="slider-container-col">
            <BeforeAfterSlider
              beforeImage={activeDesign.originalImage}
              afterImage={activeDesign.generatedImage}
              beforeLabel="Original Room Photo"
              afterLabel={`AI Redesign (${activeDesign.style})`}
            />

            {/* AI Architectural Insights */}
            <div className="ai-insights-card">
              <h3 className="insights-title">
                <Sparkles size={16} className="text-gold" />
                <span>AI Architectural & Lighting Analysis</span>
              </h3>
              <p className="insights-summary">{activeDesign.designAnalysis.styleSummary}</p>

              <div className="insights-metrics-grid">
                <div className="metric-box">
                  <span className="metric-val">{activeDesign.designAnalysis.circulationScore}/100</span>
                  <span className="metric-lbl">Circulation Score</span>
                </div>
                <div className="metric-box">
                  <span className="metric-val">{activeDesign.designAnalysis.spaceEfficiencyPct}%</span>
                  <span className="metric-lbl">Space Utilization</span>
                </div>
                <div className="metric-box">
                  <span className="metric-val">2700K</span>
                  <span className="metric-lbl">Light Harmony</span>
                </div>
                <div className="metric-box">
                  <span className="metric-val text-emerald">₹{activeDesign.estimatedCost.potentialSavings.toLocaleString('en-IN')}</span>
                  <span className="metric-lbl">Est. Savings</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Room Spec & Furnishings Sidebar */}
          <div className="specs-sidebar-col">
            {/* Design Metadata Card */}
            <div className="spec-card">
              <div className="spec-card-head">
                <div>
                  <span className="spec-sub">Room Specification</span>
                  <h3 className="spec-title">{activeDesign.roomType}</h3>
                </div>
                <span className="style-tag-badge">{activeDesign.style} Style</span>
              </div>

              {/* Total Estimated Cost Callout */}
              <div className="estimated-cost-callout">
                <div className="cost-callout-row">
                  <span className="cost-callout-label">Estimated Total Budget</span>
                  <strong className="cost-callout-val">₹{activeDesign.estimatedCost.total.toLocaleString('en-IN')}</strong>
                </div>
                <div className="cost-breakdown-sub">
                  <span>Furniture: ₹{activeDesign.estimatedCost.furnitureTotal.toLocaleString('en-IN')}</span>
                  <span>•</span>
                  <span>Decor: ₹{activeDesign.estimatedCost.decorTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Placed Furniture List */}
              <div className="placed-section">
                <h4 className="placed-section-heading">
                  <Sofa size={15} />
                  <span>Placed Furniture ({activeDesign.selectedFurniture.length})</span>
                </h4>
                <div className="placed-items-list">
                  {activeDesign.selectedFurniture.map((item) => (
                    <div key={item.id} className="placed-item-card">
                      <img src={item.imageUrl} alt={item.name} />
                      <div className="placed-item-details">
                        <span className="item-name">{item.name}</span>
                        <span className="item-brand">{item.brand} • {item.category}</span>
                      </div>
                      <span className="item-price">₹{item.basePrice.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Placed Decor List */}
              <div className="placed-section">
                <h4 className="placed-section-heading">
                  <Palette size={15} />
                  <span>Placed Decor & Lighting ({activeDesign.selectedDecor.length})</span>
                </h4>
                <div className="placed-items-list">
                  {activeDesign.selectedDecor.map((item) => (
                    <div key={item.id} className="placed-item-card">
                      <img src={item.imageUrl} alt={item.name} />
                      <div className="placed-item-details">
                        <span className="item-name">{item.name}</span>
                        <span className="item-brand">{item.brand} • {item.category}</span>
                      </div>
                      <span className="item-price">₹{item.basePrice.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Step Primary CTA */}
              <button
                type="button"
                className="btn-next-sidebar"
                onClick={() => navigate('/products')}
              >
                <span>Proceed to Price Comparison</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Design Drawer */}
      {isEditDrawerOpen && (
        <div className="drawer-overlay" onClick={() => setIsEditDrawerOpen(false)}>
          <div className="drawer-panel" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h3 className="drawer-title">Edit Room Design</h3>
                <p className="drawer-subtitle">Tweak furnishings, style, or accents and re-render.</p>
              </div>
              <button className="btn-close-drawer" onClick={() => setIsEditDrawerOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Drawer Tabs */}
            <div className="drawer-tabs">
              <button
                type="button"
                className={`drawer-tab ${activeTab === 'style' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('style')}
              >
                Change Style
              </button>
              <button
                type="button"
                className={`drawer-tab ${activeTab === 'furniture' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('furniture')}
              >
                Furniture ({selectedFurniture.length})
              </button>
              <button
                type="button"
                className={`drawer-tab ${activeTab === 'decor' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('decor')}
              >
                Decor ({selectedDecor.length})
              </button>
            </div>

            {/* Tab Content */}
            <div className="drawer-tab-content">
              {activeTab === 'style' && (
                <div className="drawer-styles-grid">
                  {interiorStyles.map(st => (
                    <div
                      key={st.id}
                      className={`drawer-style-pill ${selectedStyle === st.name ? 'style-pill-active' : ''}`}
                      onClick={() => setSelectedStyle(st.name)}
                    >
                      <img src={st.imageUrl} alt={st.name} />
                      <div>
                        <strong>{st.name}</strong>
                        <small>{st.tagline}</small>
                      </div>
                      {selectedStyle === st.name && <Check size={16} className="text-gold" />}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'furniture' && (
                <div className="drawer-items-list">
                  {furnitureCatalog.map(item => {
                    const isAdded = selectedFurniture.some(f => f.product.id === item.id);
                    return (
                      <div key={item.id} className="drawer-item-row">
                        <img src={item.imageUrl} alt={item.name} />
                        <div className="drawer-item-info">
                          <span>{item.name}</span>
                          <strong>₹{item.basePrice.toLocaleString('en-IN')}</strong>
                        </div>
                        <button
                          type="button"
                          className={`btn-toggle-item ${isAdded ? 'btn-remove' : 'btn-add'}`}
                          onClick={() => isAdded ? removeFurniture(item.id) : addFurniture(item)}
                        >
                          {isAdded ? 'Remove' : '+ Add'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'decor' && (
                <div className="drawer-items-list">
                  {decorCatalog.map(item => {
                    const isAdded = selectedDecor.some(d => d.product.id === item.id);
                    return (
                      <div key={item.id} className="drawer-item-row">
                        <img src={item.imageUrl} alt={item.name} />
                        <div className="drawer-item-info">
                          <span>{item.name}</span>
                          <strong>₹{item.basePrice.toLocaleString('en-IN')}</strong>
                        </div>
                        <button
                          type="button"
                          className={`btn-toggle-item ${isAdded ? 'btn-remove' : 'btn-add'}`}
                          onClick={() => isAdded ? removeDecor(item.id) : addDecor(item)}
                        >
                          {isAdded ? 'Remove' : '+ Add'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="drawer-footer">
              <button
                type="button"
                className="btn-apply-regen"
                onClick={handleApplyEditAndRegenerate}
              >
                <Wand2 size={16} />
                <span>Apply & Re-Generate Room</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen AI Generating Modal */}
      {isRegenerating && (
        <div className="generation-modal-overlay">
          <LoadingSteps
            currentStep={regenStep}
            currentLabel={regenLabel}
          />
        </div>
      )}

      <style>{`
        .result-page {
          padding-top: 28px;
          padding-bottom: 80px;
        }
        .result-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 20px;
        }
        .result-breadcrumb a {
          color: #94a3b8;
          text-decoration: none;
        }
        .crumb-active {
          color: #e8a910;
          font-weight: 700;
        }
        .result-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }
        .result-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(107, 143, 113, 0.16);
          border: 1px solid rgba(107, 143, 113, 0.4);
          color: #86c894;
          font-size: 0.74rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .result-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2rem, 3.2vw, 2.5rem);
          font-weight: 800;
          color: #f4f1ea;
          margin-bottom: 6px;
        }
        .result-subheading {
          font-size: 0.88rem;
          color: #94a3b8;
          max-width: 620px;
          line-height: 1.5;
        }
        .header-action-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .btn-action-outline {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 16px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #f4f1ea;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .btn-action-outline:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(200, 134, 10, 0.4);
        }
        .btn-saved {
          background: rgba(200, 134, 10, 0.15);
          border-color: #e8a910;
          color: #fbd561;
        }
        .btn-next-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          border-radius: 10px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-size: 0.9rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(200, 134, 10, 0.4);
          transition: transform 0.18s ease;
        }
        .btn-next-cta:hover {
          transform: translateY(-2px);
        }

        /* 2-Column Grid */
        .result-presentation-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 32px;
          align-items: start;
        }
        .slider-container-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .ai-insights-card {
          background: rgba(17, 26, 54, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 24px;
        }
        .insights-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.15rem;
          color: #f4f1ea;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }
        .insights-summary {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .insights-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        .metric-box {
          background: rgba(11, 19, 43, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 14px;
          text-align: center;
        }
        .metric-val {
          display: block;
          font-size: 1.2rem;
          font-weight: 800;
          color: #fbd561;
          margin-bottom: 4px;
        }
        .metric-lbl {
          font-size: 0.7rem;
          color: #94a3b8;
          text-transform: uppercase;
        }

        /* Sidebar */
        .specs-sidebar-col {
          display: flex;
          flex-direction: column;
        }
        .spec-card {
          background: #111a36;
          border: 1px solid rgba(200, 134, 10, 0.35);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 20px 45px -10px rgba(0, 0, 0, 0.6);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .spec-card-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .spec-sub {
          font-size: 0.72rem;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .spec-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.3rem;
          color: #f4f1ea;
        }
        .style-tag-badge {
          background: rgba(200, 134, 10, 0.15);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #fbd561;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .estimated-cost-callout {
          background: rgba(11, 19, 43, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 16px;
        }
        .cost-callout-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }
        .cost-callout-label {
          font-size: 0.84rem;
          color: #cbd5e1;
          font-weight: 600;
        }
        .cost-callout-val {
          font-size: 1.35rem;
          color: #e8a910;
        }
        .cost-breakdown-sub {
          font-size: 0.74rem;
          color: #94a3b8;
          display: flex;
          gap: 8px;
        }
        .placed-section {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .placed-section-heading {
          font-size: 0.8rem;
          font-weight: 700;
          color: #cbd5e1;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .placed-items-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-height: 220px;
          overflow-y: auto;
        }
        .placed-item-card {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(11, 19, 43, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          padding: 8px 10px;
        }
        .placed-item-card img {
          width: 38px;
          height: 38px;
          border-radius: 7px;
          object-fit: cover;
        }
        .placed-item-details {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .item-name {
          font-size: 0.78rem;
          font-weight: 600;
          color: #f4f1ea;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 170px;
        }
        .item-brand {
          font-size: 0.68rem;
          color: #94a3b8;
        }
        .item-price {
          font-size: 0.82rem;
          font-weight: 700;
          color: #e8a910;
        }
        .btn-next-sidebar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px;
          border-radius: 12px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-weight: 800;
          font-size: 0.92rem;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(200, 134, 10, 0.35);
        }

        /* Edit Drawer */
        .drawer-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          z-index: 1400;
          display: flex;
          justify-content: flex-end;
        }
        .drawer-panel {
          width: 440px;
          max-width: 90vw;
          background: #0b132b;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 24px;
          animation: slideIn 0.25s ease;
        }
        .drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        .drawer-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.3rem;
          color: #f4f1ea;
        }
        .drawer-subtitle {
          font-size: 0.8rem;
          color: #94a3b8;
        }
        .btn-close-drawer {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
        }
        .drawer-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: rgba(255, 255, 255, 0.05);
          padding: 4px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .drawer-tab {
          padding: 8px 4px;
          border-radius: 6px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
        }
        .tab-active {
          background: #1c2541;
          color: #e8a910;
        }
        .drawer-tab-content {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .drawer-styles-grid {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .drawer-style-pill {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
        }
        .drawer-style-pill img {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          object-fit: cover;
        }
        .drawer-style-pill div {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .drawer-style-pill strong { font-size: 0.86rem; color: #f4f1ea; }
        .drawer-style-pill small { font-size: 0.72rem; color: #94a3b8; }
        .style-pill-active {
          border-color: #e8a910;
          background: rgba(200, 134, 10, 0.15);
        }
        .drawer-items-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .drawer-item-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
        }
        .drawer-item-row img {
          width: 36px;
          height: 36px;
          border-radius: 6px;
          object-fit: cover;
        }
        .drawer-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .drawer-item-info span { font-size: 0.78rem; color: #f4f1ea; }
        .drawer-item-info strong { font-size: 0.76rem; color: #e8a910; }
        .btn-toggle-item {
          padding: 5px 10px;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
        }
        .btn-add { background: rgba(200, 134, 10, 0.2); border: 1px solid #e8a910; color: #fbd561; }
        .btn-remove { background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.35); color: #f87171; }
        .drawer-footer {
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .btn-apply-regen {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          border-radius: 10px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-weight: 800;
          cursor: pointer;
        }
        .empty-result-state {
          padding: 80px 0;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 980px) {
          .result-presentation-grid { grid-template-columns: 1fr; }
          .insights-metrics-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </PageLayout>
  );
}
