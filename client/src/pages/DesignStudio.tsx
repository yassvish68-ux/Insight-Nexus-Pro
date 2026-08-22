import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, Upload, Image as ImageIcon, Check, Plus, Minus,
  Trash2, Wand2, Search, SlidersHorizontal, Ruler,
  Info, ArrowRight, Star, RefreshCw, X
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import LoadingSteps from '../components/design/LoadingSteps';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';
import {
  interiorStyles, furnitureCatalog, decorCatalog,
  furnitureCategories, decorCategories
} from '../data/catalog';
import { generateRoomDesign } from '../services/aiService';

export default function DesignStudio() {
  const {
    roomImage, setRoomImage,
    roomType, setRoomType,
    dimensions, setDimensions,
    selectedStyle, setSelectedStyle,
    selectedFurniture, addFurniture, removeFurniture, updateFurnitureQty,
    selectedDecor, addDecor, removeDecor, updateDecorQty,
    budgetTier, setBudgetTier,
    customBudget, setCustomBudget,
    furnitureTotal, decorTotal, combinedTotal, totalBudgetLimit,
    setCurrentDesign, saveDesign,
  } = useDesign();

  const { showToast } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter & Search states
  const [furnitureCategory, setFurnitureCategory] = useState('All');
  const [furnitureSearch, setFurnitureSearch] = useState('');
  const [furnitureSort, setFurnitureSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [decorCategory, setDecorCategory] = useState('All');
  const [decorSearch, setDecorSearch] = useState('');

  // AI Loading State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(1);
  const [generationLabel, setGenerationLabel] = useState('');

  // File Upload Handlers
  const handleFile = (file: File) => {
    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/)) {
      showToast('Please upload a JPG, PNG, or WEBP room image', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setRoomImage(e.target?.result as string);
      showToast('Room photo successfully uploaded!', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Filtered furniture list
  const filteredFurniture = furnitureCatalog
    .filter(item => {
      const matchCat = furnitureCategory === 'All' || item.category === furnitureCategory;
      const matchSearch = item.name.toLowerCase().includes(furnitureSearch.toLowerCase())
        || item.brand.toLowerCase().includes(furnitureSearch.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (furnitureSort === 'price-asc') return a.basePrice - b.basePrice;
      if (furnitureSort === 'price-desc') return b.basePrice - a.basePrice;
      return 0;
    });

  // Filtered decor list
  const filteredDecor = decorCatalog
    .filter(item => {
      const matchCat = decorCategory === 'All' || item.category === decorCategory;
      const matchSearch = item.name.toLowerCase().includes(decorSearch.toLowerCase())
        || item.brand.toLowerCase().includes(decorSearch.toLowerCase());
      return matchCat && matchSearch;
    });

  // Check if item is currently in room
  const getFurnitureQuantity = (id: string) => {
    return selectedFurniture.find(f => f.product.id === id)?.quantity || 0;
  };

  const getDecorQuantity = (id: string) => {
    return selectedDecor.find(d => d.product.id === id)?.quantity || 0;
  };

  // Generation Trigger
  const handleGenerate = async () => {
    if (!roomImage) {
      showToast('Please upload a photo of your room first', 'warning');
      return;
    }
    if (!selectedStyle) {
      showToast('Please select your preferred design style', 'warning');
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateRoomDesign({
        image: roomImage,
        selectedStyle,
        selectedFurniture: selectedFurniture.map(f => f.product),
        selectedDecor: selectedDecor.map(d => d.product),
        dimensions,
        roomType,
        onProgress: (step, label) => {
          setGenerationStep(step);
          setGenerationLabel(label);
        },
      });

      setCurrentDesign(result);
      saveDesign(result);
      setIsGenerating(false);
      showToast('AI Room Design Generated Successfully!', 'success');
      navigate('/design-result');
    } catch (err) {
      setIsGenerating(false);
      showToast('Design generation failed. Please try again.', 'error');
    }
  };

  const canGenerate = Boolean(roomImage && selectedStyle);

  return (
    <PageLayout>
      <div className="studio-page container">
        {/* Studio Header */}
        <div className="studio-header">
          <div>
            <div className="studio-pill">
              <Wand2 size={14} />
              <span>Interactive AI Studio Workspace</span>
            </div>
            <h1 className="studio-title">Design Your Room</h1>
            <p className="studio-subtitle">
              Upload your room photo, pick signature interior styles and real furniture pieces, then generate a tailored photorealistic space.
            </p>
          </div>

          {/* Live floating budget status */}
          <div className="budget-preview-pill">
            <div className="budget-row-label">
              <span>Estimated Budget</span>
              <strong>₹{combinedTotal.toLocaleString('en-IN')}</strong>
            </div>
            <div className="budget-sub-stats">
              <span>Furn: ₹{furnitureTotal.toLocaleString('en-IN')}</span>
              <span>•</span>
              <span>Decor: ₹{decorTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Studio Content Grid */}
        <div className="studio-grid">
          {/* Main Configuration Stream */}
          <div className="studio-main-stream">
            {/* 1. ROOM UPLOAD & DIMENSIONS */}
            <section className="studio-section">
              <div className="section-head">
                <div className="step-badge">1</div>
                <div>
                  <h2 className="section-heading">Upload Room Photo & Space Details</h2>
                  <p className="section-desc">Share a photo of your existing room. Our AI evaluates daylight direction, doors, and clearances.</p>
                </div>
              </div>

              {/* Upload Dropzone */}
              <div
                className={`upload-dropzone ${roomImage ? 'dropzone-has-image' : ''}`}
                onDragOver={e => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => !roomImage && fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept="image/jpeg,image/png,image/webp"
                  onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
                />

                {roomImage ? (
                  <div className="preview-container">
                    <img src={roomImage} alt="Room Preview" className="uploaded-preview-img" />
                    <div className="preview-overlay-bar">
                      <div className="preview-info">
                        <ImageIcon size={16} />
                        <span>Room Photo Loaded (Ready for AI)</span>
                      </div>
                      <div className="preview-actions">
                        <button
                          type="button"
                          className="btn-pill-action"
                          onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                        >
                          <RefreshCw size={13} />
                          <span>Replace</span>
                        </button>
                        <button
                          type="button"
                          className="btn-pill-action btn-danger"
                          onClick={(e) => { e.stopPropagation(); setRoomImage(null); }}
                        >
                          <X size={14} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="dropzone-idle">
                    <div className="upload-icon-circle">
                      <Upload size={28} />
                    </div>
                    <h3 className="dropzone-title">Upload a photo of your room</h3>
                    <p className="dropzone-sub">Drag and drop your image here, or browse files</p>
                    <span className="supported-formats-badge">Supports: JPG, JPEG, PNG, WEBP (Max 15MB)</span>
                  </div>
                )}
              </div>

              {/* Room Dimensions and Type Row */}
              <div className="room-meta-grid">
                <div className="meta-field">
                  <label>Room Category</label>
                  <select
                    value={roomType}
                    onChange={e => setRoomType(e.target.value)}
                    className="select-input"
                  >
                    {['Living Room', 'Master Bedroom', 'Home Office', 'Dining Room', 'Kitchen', 'Balcony Lounge', 'Guest Bedroom'].map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div className="meta-field">
                  <label>Length ({dimensions.unit})</label>
                  <input
                    type="number"
                    min="4"
                    max="60"
                    value={dimensions.length}
                    onChange={e => setDimensions({ ...dimensions, length: Number(e.target.value) || 0 })}
                    className="text-input"
                  />
                </div>

                <div className="meta-field">
                  <label>Width ({dimensions.unit})</label>
                  <input
                    type="number"
                    min="4"
                    max="60"
                    value={dimensions.width}
                    onChange={e => setDimensions({ ...dimensions, width: Number(e.target.value) || 0 })}
                    className="text-input"
                  />
                </div>

                <div className="meta-field">
                  <label>Height ({dimensions.unit})</label>
                  <input
                    type="number"
                    min="6"
                    max="25"
                    value={dimensions.height}
                    onChange={e => setDimensions({ ...dimensions, height: Number(e.target.value) || 0 })}
                    className="text-input"
                  />
                </div>

                <div className="meta-field">
                  <label>Measurement Unit</label>
                  <select
                    value={dimensions.unit}
                    onChange={e => setDimensions({ ...dimensions, unit: e.target.value as 'ft' | 'm' })}
                    className="select-input"
                  >
                    <option value="ft">Feet (ft)</option>
                    <option value="m">Meters (m)</option>
                  </select>
                </div>
              </div>
            </section>

            {/* 2. CHOOSE YOUR STYLE */}
            <section className="studio-section">
              <div className="section-head">
                <div className="step-badge">2</div>
                <div>
                  <h2 className="section-heading">Choose Your Design Style</h2>
                  <p className="section-desc">Select an interior design theme to guide furniture placement, textures, and color tones.</p>
                </div>
              </div>

              <div className="styles-selector-grid">
                {interiorStyles.map((st) => {
                  const isSelected = selectedStyle.toLowerCase() === st.name.toLowerCase();
                  return (
                    <div
                      key={st.id}
                      className={`style-select-card ${isSelected ? 'style-card-active' : ''}`}
                      onClick={() => setSelectedStyle(st.name)}
                    >
                      <div className="style-card-thumb">
                        <img src={st.imageUrl} alt={st.name} />
                        {isSelected && (
                          <div className="style-selected-badge">
                            <Check size={14} />
                            <span>Selected</span>
                          </div>
                        )}
                      </div>

                      <div className="style-card-info">
                        <div className="style-header-row">
                          <h3 className="style-title">{st.name}</h3>
                          <div className="palette-dots">
                            {st.palette.slice(0, 4).map((c, i) => (
                              <span key={i} className="palette-dot" style={{ background: c }} />
                            ))}
                          </div>
                        </div>
                        <p className="style-desc">{st.tagline}</p>
                        <button
                          type="button"
                          className={`btn-style-choose ${isSelected ? 'btn-chosen' : ''}`}
                          onClick={(e) => { e.stopPropagation(); setSelectedStyle(st.name); }}
                        >
                          {isSelected ? 'Active Style ✓' : 'Select Style'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. FURNITURE LIBRARY */}
            <section className="studio-section">
              <div className="section-head">
                <div className="step-badge">3</div>
                <div>
                  <h2 className="section-heading">Select Furniture Pieces</h2>
                  <p className="section-desc">Browse 15+ curated items. Add sofas, beds, coffee tables, and storage to your room.</p>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="catalog-filters-bar">
                <div className="search-box">
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search furniture by name or brand..."
                    value={furnitureSearch}
                    onChange={e => setFurnitureSearch(e.target.value)}
                  />
                </div>

                <div className="sort-box">
                  <SlidersHorizontal size={15} />
                  <select
                    value={furnitureSort}
                    onChange={e => setFurnitureSort(e.target.value as typeof furnitureSort)}
                    className="select-sort"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Category Pills */}
              <div className="category-pills-row">
                {furnitureCategories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-pill ${furnitureCategory === cat ? 'cat-pill-active' : ''}`}
                    onClick={() => setFurnitureCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Furniture Cards Grid */}
              <div className="products-selection-grid">
                {filteredFurniture.map(item => {
                  const qty = getFurnitureQuantity(item.id);
                  const isAdded = qty > 0;

                  return (
                    <div key={item.id} className={`product-select-card ${isAdded ? 'product-card-selected' : ''}`}>
                      <div className="product-thumb">
                        <img src={item.imageUrl} alt={item.name} />
                        <span className="cat-chip">{item.category}</span>
                        {isAdded && <span className="in-room-badge">✓ In Room ({qty})</span>}
                      </div>

                      <div className="product-body">
                        <span className="brand-label">{item.brand}</span>
                        <h4 className="item-title">{item.name}</h4>
                        <div className="dimensions-line">
                          <Ruler size={12} />
                          <span>{item.dimensions.width}×{item.dimensions.height}×{item.dimensions.depth} cm</span>
                        </div>

                        <div className="product-rating">
                          <Star size={12} fill="#e8a910" color="#e8a910" />
                          <span>{item.rating}</span>
                          <small>({item.reviewsCount})</small>
                        </div>

                        <div className="price-and-action">
                          <div className="price-tag">
                            ₹{item.basePrice.toLocaleString('en-IN')}
                          </div>

                          {isAdded ? (
                            <div className="qty-controls">
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => {
                                  if (qty === 1) removeFurniture(item.id);
                                  else updateFurnitureQty(item.id, -1);
                                }}
                              >
                                {qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                              </button>
                              <span className="qty-num">{qty}</span>
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => updateFurnitureQty(item.id, 1)}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="btn-add-item"
                              onClick={() => {
                                addFurniture(item);
                                showToast(`Added ${item.name}`, 'success');
                              }}
                            >
                              <Plus size={14} />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 4. DECOR LIBRARY */}
            <section className="studio-section">
              <div className="section-head">
                <div className="step-badge">4</div>
                <div>
                  <h2 className="section-heading">Select Decoration & Lighting</h2>
                  <p className="section-desc">Layer warm lighting, textured rugs, indoor greenery, and focal wall art.</p>
                </div>
              </div>

              {/* Decor Search Bar */}
              <div className="catalog-filters-bar">
                <div className="search-box">
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search decor by name or brand..."
                    value={decorSearch}
                    onChange={e => setDecorSearch(e.target.value)}
                  />
                </div>
              </div>

              {/* Category Pills */}
              <div className="category-pills-row">
                {decorCategories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-pill ${decorCategory === cat ? 'cat-pill-active' : ''}`}
                    onClick={() => setDecorCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Decor Cards Grid */}
              <div className="products-selection-grid">
                {filteredDecor.map(item => {
                  const qty = getDecorQuantity(item.id);
                  const isAdded = qty > 0;

                  return (
                    <div key={item.id} className={`product-select-card ${isAdded ? 'product-card-selected' : ''}`}>
                      <div className="product-thumb">
                        <img src={item.imageUrl} alt={item.name} />
                        <span className="cat-chip">{item.category}</span>
                        {isAdded && <span className="in-room-badge">✓ In Room ({qty})</span>}
                      </div>

                      <div className="product-body">
                        <span className="brand-label">{item.brand}</span>
                        <h4 className="item-title">{item.name}</h4>
                        <div className="dimensions-line">
                          <span>{item.material.slice(0, 32)}...</span>
                        </div>

                        <div className="product-rating">
                          <Star size={12} fill="#e8a910" color="#e8a910" />
                          <span>{item.rating}</span>
                          <small>({item.reviewsCount})</small>
                        </div>

                        <div className="price-and-action">
                          <div className="price-tag">
                            ₹{item.basePrice.toLocaleString('en-IN')}
                          </div>

                          {isAdded ? (
                            <div className="qty-controls">
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => {
                                  if (qty === 1) removeDecor(item.id);
                                  else updateDecorQty(item.id, -1);
                                }}
                              >
                                {qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                              </button>
                              <span className="qty-num">{qty}</span>
                              <button
                                type="button"
                                className="qty-btn"
                                onClick={() => updateDecorQty(item.id, 1)}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="btn-add-item"
                              onClick={() => {
                                addDecor(item);
                                showToast(`Added ${item.name}`, 'success');
                              }}
                            >
                              <Plus size={14} />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Sticky Sidebar: Budget & Summary Panel */}
          <aside className="studio-sidebar">
            <div className="sidebar-card">
              <h3 className="sidebar-title">
                <Sparkles size={16} className="text-gold" />
                <span>Room Design Summary</span>
              </h3>

              {/* Target Budget Filter */}
              <div className="budget-target-box">
                <label className="budget-label">Set Your Target Budget</label>
                <div className="budget-tier-pills">
                  {['₹10,000 – ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000+'].map(tier => (
                    <button
                      key={tier}
                      type="button"
                      className={`tier-btn ${budgetTier === tier ? 'tier-btn-active' : ''}`}
                      onClick={() => setBudgetTier(tier)}
                    >
                      {tier}
                    </button>
                  ))}
                </div>

                <div className="custom-budget-row">
                  <span>Custom Target (₹):</span>
                  <input
                    type="number"
                    min="5000"
                    step="5000"
                    value={customBudget}
                    onChange={e => setCustomBudget(Number(e.target.value) || 0)}
                    className="custom-budget-input"
                  />
                </div>
              </div>

              {/* Cost Calculation Breakdown */}
              <div className="cost-breakdown-box">
                <div className="cost-line">
                  <span>Furniture Cost ({selectedFurniture.reduce((a, f) => a + f.quantity, 0)} items):</span>
                  <strong>₹{furnitureTotal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="cost-line">
                  <span>Decor Cost ({selectedDecor.reduce((a, d) => a + d.quantity, 0)} items):</span>
                  <strong>₹{decorTotal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="cost-divider" />
                <div className="cost-line total-line">
                  <span>Total Estimated Budget:</span>
                  <strong className="gradient-gold-text">₹{combinedTotal.toLocaleString('en-IN')}</strong>
                </div>

                {combinedTotal > totalBudgetLimit && (
                  <div className="budget-alert-pill">
                    <Info size={14} />
                    <span>Exceeds target tier by ₹{(combinedTotal - totalBudgetLimit).toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              {/* Selected Items Mini List */}
              <div className="selected-items-mini-list">
                <h4 className="mini-list-title">Selected Assets in Room ({selectedFurniture.length + selectedDecor.length})</h4>
                {selectedFurniture.length === 0 && selectedDecor.length === 0 ? (
                  <p className="no-items-hint">No items added yet. Click "+ Add" on furniture and decor to place them in your design.</p>
                ) : (
                  <div className="mini-items-scroll">
                    {selectedFurniture.map(({ product, quantity }) => (
                      <div key={product.id} className="mini-item-row">
                        <img src={product.imageUrl} alt={product.name} />
                        <div className="mini-item-info">
                          <span className="mini-name">{product.name}</span>
                          <span className="mini-price">₹{product.basePrice.toLocaleString('en-IN')} × {quantity}</span>
                        </div>
                        <button className="mini-remove" onClick={() => removeFurniture(product.id)}><X size={13} /></button>
                      </div>
                    ))}
                    {selectedDecor.map(({ product, quantity }) => (
                      <div key={product.id} className="mini-item-row">
                        <img src={product.imageUrl} alt={product.name} />
                        <div className="mini-item-info">
                          <span className="mini-name">{product.name}</span>
                          <span className="mini-price">₹{product.basePrice.toLocaleString('en-IN')} × {quantity}</span>
                        </div>
                        <button className="mini-remove" onClick={() => removeDecor(product.id)}><X size={13} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Main Generation CTA */}
              <button
                type="button"
                className="btn-generate-main"
                disabled={!canGenerate}
                onClick={handleGenerate}
                id="generate-room-btn"
              >
                <Wand2 size={18} />
                <span>Generate My Room</span>
                <ArrowRight size={18} />
              </button>

              {!roomImage && (
                <p className="validation-hint">⚠️ Please upload a room photo above to enable generation.</p>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Fullscreen AI Generating Modal */}
      {isGenerating && (
        <div className="generation-modal-overlay">
          <LoadingSteps
            currentStep={generationStep}
            currentLabel={generationLabel}
          />
        </div>
      )}

      <style>{`
        .studio-page {
          padding-top: 36px;
          padding-bottom: 80px;
        }
        .studio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }
        .studio-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(200, 134, 10, 0.12);
          border: 1px solid rgba(200, 134, 10, 0.35);
          color: #fbd561;
          font-size: 0.76rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .studio-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2rem, 3.2vw, 2.6rem);
          font-weight: 800;
          color: #f4f1ea;
          margin-bottom: 8px;
        }
        .studio-subtitle {
          font-size: 0.92rem;
          color: #94a3b8;
          max-width: 650px;
          line-height: 1.6;
        }
        .budget-preview-pill {
          background: #111a36;
          border: 1px solid rgba(200, 134, 10, 0.35);
          border-radius: 14px;
          padding: 14px 20px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        }
        .budget-row-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.88rem;
          color: #cbd5e1;
        }
        .budget-row-label strong {
          color: #e8a910;
          font-size: 1.25rem;
        }
        .budget-sub-stats {
          font-size: 0.74rem;
          color: #94a3b8;
          margin-top: 4px;
          display: flex;
          gap: 6px;
        }

        /* Layout Grid */
        .studio-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 32px;
          align-items: start;
        }
        .studio-main-stream {
          display: flex;
          flex-direction: column;
          gap: 42px;
        }
        .studio-section {
          background: rgba(17, 26, 54, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 15px 35px -10px rgba(0, 0, 0, 0.5);
        }
        .section-head {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 24px;
        }
        .step-badge {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          font-weight: 800;
          font-size: 0.95rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(200, 134, 10, 0.35);
        }
        .section-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.35rem;
          color: #f4f1ea;
          margin-bottom: 4px;
        }
        .section-desc {
          font-size: 0.84rem;
          color: #94a3b8;
        }

        /* Dropzone */
        .upload-dropzone {
          border: 2px dashed rgba(200, 134, 10, 0.4);
          border-radius: 16px;
          padding: 24px;
          background: rgba(11, 19, 43, 0.6);
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }
        .upload-dropzone:hover {
          border-color: #e8a910;
          background: rgba(200, 134, 10, 0.06);
        }
        .dropzone-has-image {
          padding: 0;
          border-style: solid;
        }
        .dropzone-idle {
          padding: 24px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .upload-icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(200, 134, 10, 0.15);
          color: #e8a910;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 6px;
        }
        .dropzone-title {
          font-size: 1.05rem;
          color: #f4f1ea;
          font-weight: 700;
        }
        .dropzone-sub {
          font-size: 0.82rem;
          color: #94a3b8;
        }
        .supported-formats-badge {
          font-size: 0.72rem;
          color: #cbd5e1;
          background: rgba(255, 255, 255, 0.06);
          padding: 4px 12px;
          border-radius: 999px;
        }
        .preview-container {
          position: relative;
          width: 100%;
          height: 320px;
        }
        .uploaded-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .preview-overlay-bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(7, 13, 30, 0.95) 0%, rgba(7, 13, 30, 0.6) 80%, transparent 100%);
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .preview-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #86c894;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .preview-actions {
          display: flex;
          gap: 8px;
        }
        .btn-pill-action {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #f4f1ea;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-danger {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.4);
          color: #f87171;
        }

        /* Meta inputs */
        .room-meta-grid {
          display: grid;
          grid-template-columns: 1.4fr repeat(4, 1fr);
          gap: 14px;
          margin-top: 20px;
        }
        .meta-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .meta-field label {
          font-size: 0.75rem;
          color: #cbd5e1;
          font-weight: 600;
        }
        .select-input, .text-input {
          padding: 10px 12px;
          background: #0b132b;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9px;
          color: #f4f1ea;
          font-size: 0.84rem;
          outline: none;
        }
        .select-input:focus, .text-input:focus {
          border-color: #e8a910;
        }

        /* Styles Selector */
        .styles-selector-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .style-select-card {
          background: #0b132b;
          border: 2px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
        }
        .style-select-card:hover {
          border-color: rgba(200, 134, 10, 0.4);
          transform: translateY(-2px);
        }
        .style-card-active {
          border-color: #e8a910 !important;
          box-shadow: 0 0 20px rgba(232, 169, 16, 0.25);
          background: #111c3d;
        }
        .style-card-thumb {
          position: relative;
          height: 120px;
        }
        .style-card-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .style-selected-badge {
          position: absolute;
          top: 8px; right: 8px;
          background: #e8a910;
          color: #0b132b;
          font-size: 0.68rem;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .style-card-info {
          padding: 14px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .style-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }
        .style-title {
          font-size: 0.95rem;
          color: #f4f1ea;
          font-weight: 700;
        }
        .palette-dots {
          display: flex;
          gap: 3px;
        }
        .palette-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .style-desc {
          font-size: 0.74rem;
          color: #94a3b8;
          line-height: 1.4;
          margin-bottom: 12px;
          flex: 1;
        }
        .btn-style-choose {
          width: 100%;
          padding: 7px;
          border-radius: 7px;
          font-size: 0.76rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: #cbd5e1;
          cursor: pointer;
        }
        .btn-chosen {
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          border-color: transparent;
        }

        /* Filter bar */
        .catalog-filters-bar {
          display: flex;
          gap: 14px;
          margin-bottom: 16px;
        }
        .search-box {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 12px;
          color: #64748b;
        }
        .search-box input {
          width: 100%;
          padding: 9px 12px 9px 38px;
          background: #0b132b;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9px;
          color: #f4f1ea;
          font-size: 0.84rem;
          outline: none;
        }
        .sort-box {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #94a3b8;
        }
        .select-sort {
          padding: 9px 12px;
          background: #0b132b;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9px;
          color: #f4f1ea;
          font-size: 0.84rem;
          outline: none;
        }
        .category-pills-row {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 8px;
          margin-bottom: 18px;
        }
        .cat-pill {
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.18s ease;
        }
        .cat-pill-active {
          background: rgba(200, 134, 10, 0.18);
          border-color: #e8a910;
          color: #fbd561;
        }

        /* Products Grid */
        .products-selection-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .product-select-card {
          background: #0b132b;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.18s ease;
        }
        .product-card-selected {
          border-color: #e8a910;
          background: #111a36;
        }
        .product-thumb {
          position: relative;
          height: 150px;
        }
        .product-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .cat-chip {
          position: absolute;
          top: 8px; left: 8px;
          background: rgba(11, 19, 43, 0.85);
          color: #cbd5e1;
          font-size: 0.68rem;
          padding: 2px 7px;
          border-radius: 4px;
        }
        .in-room-badge {
          position: absolute;
          bottom: 8px; right: 8px;
          background: #e8a910;
          color: #0b132b;
          font-size: 0.68rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: 999px;
        }
        .product-body {
          padding: 14px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .brand-label {
          font-size: 0.7rem;
          color: #e8a910;
          font-weight: 600;
          text-transform: uppercase;
        }
        .item-title {
          font-size: 0.85rem;
          color: #f4f1ea;
          font-weight: 600;
          margin: 3px 0 6px;
          line-height: 1.35;
          min-height: 36px;
        }
        .dimensions-line {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.7rem;
          color: #64748b;
          margin-bottom: 6px;
        }
        .product-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.72rem;
          color: #cbd5e1;
          margin-bottom: 12px;
        }
        .price-and-action {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
        }
        .price-tag {
          font-size: 0.95rem;
          font-weight: 800;
          color: #f4f1ea;
        }
        .btn-add-item {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          border-radius: 7px;
          background: rgba(200, 134, 10, 0.15);
          border: 1px solid rgba(200, 134, 10, 0.4);
          color: #fbd561;
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
        }
        .qty-controls {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 7px;
          padding: 3px 6px;
        }
        .qty-btn {
          background: none;
          border: none;
          color: #cbd5e1;
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        .qty-num {
          font-size: 0.78rem;
          font-weight: 700;
          color: #e8a910;
          min-width: 14px;
          text-align: center;
        }

        /* Sidebar */
        .studio-sidebar {
          position: sticky;
          top: 96px;
        }
        .sidebar-card {
          background: #111a36;
          border: 1px solid rgba(200, 134, 10, 0.35);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .sidebar-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.15rem;
          color: #f4f1ea;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .budget-target-box {
          background: rgba(11, 19, 43, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 14px;
        }
        .budget-label {
          font-size: 0.76rem;
          font-weight: 700;
          color: #94a3b8;
          text-transform: uppercase;
          margin-bottom: 8px;
          display: block;
        }
        .budget-tier-pills {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          margin-bottom: 10px;
        }
        .tier-btn {
          padding: 6px 4px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          font-size: 0.68rem;
          font-weight: 600;
          cursor: pointer;
        }
        .tier-btn-active {
          background: rgba(200, 134, 10, 0.2);
          border-color: #e8a910;
          color: #fbd561;
        }
        .custom-budget-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.74rem;
          color: #94a3b8;
        }
        .custom-budget-input {
          width: 100px;
          padding: 4px 8px;
          background: #0b132b;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 6px;
          color: #f4f1ea;
          font-size: 0.78rem;
          font-weight: 700;
          outline: none;
        }
        .cost-breakdown-box {
          background: rgba(11, 19, 43, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cost-line {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #94a3b8;
        }
        .cost-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
          margin: 4px 0;
        }
        .total-line {
          font-size: 0.88rem;
          color: #f4f1ea;
        }
        .budget-alert-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 0.72rem;
          margin-top: 4px;
        }
        .selected-items-mini-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .mini-list-title {
          font-size: 0.78rem;
          color: #cbd5e1;
          font-weight: 700;
        }
        .no-items-hint {
          font-size: 0.74rem;
          color: #64748b;
          line-height: 1.4;
        }
        .mini-items-scroll {
          max-height: 160px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .mini-item-row {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(11, 19, 43, 0.8);
          padding: 6px 8px;
          border-radius: 8px;
        }
        .mini-item-row img {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          object-fit: cover;
        }
        .mini-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .mini-name {
          font-size: 0.72rem;
          color: #f4f1ea;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 160px;
        }
        .mini-price {
          font-size: 0.68rem;
          color: #e8a910;
        }
        .mini-remove {
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
        }
        .mini-remove:hover { color: #f87171; }
        .btn-generate-main {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px;
          border-radius: 12px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-weight: 800;
          font-size: 0.95rem;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(200, 134, 10, 0.4);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .btn-generate-main:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(200, 134, 10, 0.5);
        }
        .btn-generate-main:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .validation-hint {
          font-size: 0.72rem;
          color: #fbd561;
          text-align: center;
        }

        /* Generation Modal */
        .generation-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(10px);
          z-index: 1500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        @media (max-width: 1080px) {
          .studio-grid { grid-template-columns: 1fr; }
          .studio-sidebar { position: static; }
          .styles-selector-grid { grid-template-columns: 1fr 1fr; }
          .products-selection-grid { grid-template-columns: 1fr 1fr; }
          .room-meta-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .styles-selector-grid { grid-template-columns: 1fr; }
          .products-selection-grid { grid-template-columns: 1fr; }
          .room-meta-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageLayout>
  );
}
