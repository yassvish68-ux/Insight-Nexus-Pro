import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, Star, Sparkles, X } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Badge from '../components/ui/Badge';
import { furnitureData, categories, styles } from '../data/furniture';
import { useApp } from '../context/AppContext';

export default function FurnitureGallery() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStyle, setActiveStyle] = useState('All');
  const [priceMax, setPriceMax] = useState(5000);
  const [showFilters, setShowFilters] = useState(false);
  const { addToWishlist, removeFromWishlist, isWishlisted, user } = useApp();

  const filtered = useMemo(() => {
    return furnitureData.filter(item => {
      const matchQ = !query || item.name.toLowerCase().includes(query.toLowerCase()) || item.tags.some(t => t.includes(query.toLowerCase()));
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const matchStyle = activeStyle === 'All' || item.style.some(s => s === activeStyle);
      const matchPrice = item.price <= priceMax;
      return matchQ && matchCat && matchStyle && matchPrice;
    });
  }, [query, activeCategory, activeStyle, priceMax]);

  function toggleWishlist(item: typeof furnitureData[0]) {
    if (isWishlisted(item.id)) removeFromWishlist(item.id);
    else addToWishlist(item);
  }

  return (
    <PageLayout>
      <div className="gallery-page">
        <div className="container">
          {/* Header */}
          <div className="gallery-header">
            <div>
              <p className="section-label"><Sparkles size={13} /> AI-Curated Catalog</p>
              <h1>Furniture Gallery</h1>
              <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>
                Curated for your <strong style={{ color: 'var(--gold-300)' }}>{user.styleProfile}</strong> aesthetic
              </p>
            </div>
          </div>

          {/* AI Recommendation Banner */}
          <div className="ai-rec-banner">
            <div className="ai-rec-icon"><Sparkles size={18} /></div>
            <div>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>AI Picks for You</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                Based on your {user.styleProfile} style — we've highlighted pieces that match your aesthetic perfectly.
              </p>
            </div>
            <Badge label="Personalized" variant="gold" size="md" />
          </div>

          {/* Search & Filter Bar */}
          <div className="search-bar-wrap">
            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search furniture, styles, materials..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                id="furniture-search"
              />
              {query && <button className="search-clear" onClick={() => setQuery('')}><X size={14} /></button>}
            </div>
            <button
              className={`filter-toggle-btn ${showFilters ? 'filter-toggle-active' : ''}`}
              onClick={() => setShowFilters(f => !f)}
              id="furniture-filter-toggle"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="filter-panel">
              <div className="filter-group">
                <p className="filter-label">Category</p>
                <div className="filter-pills">
                  {categories.map(c => (
                    <button
                      key={c}
                      id={`cat-${c}`}
                      className={`filter-pill ${activeCategory === c ? 'filter-pill-active' : ''}`}
                      onClick={() => setActiveCategory(c)}
                    >{c}</button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <p className="filter-label">Style</p>
                <div className="filter-pills">
                  {styles.map(s => (
                    <button
                      key={s}
                      id={`style-${s}`}
                      className={`filter-pill ${activeStyle === s ? 'filter-pill-active' : ''}`}
                      onClick={() => setActiveStyle(s)}
                    >{s}</button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <p className="filter-label">Max Price: <span style={{ color: 'var(--gold-300)', fontWeight: 700 }}>${priceMax.toLocaleString()}</span></p>
                <input
                  type="range" min={100} max={5000} step={50}
                  value={priceMax} onChange={e => setPriceMax(+e.target.value)}
                  className="price-range" id="furniture-price-range"
                />
              </div>
            </div>
          )}

          {/* Results count */}
          <p className="results-count">{filtered.length} items found</p>

          {/* Grid */}
          <div className="furniture-grid">
            {filtered.map(item => {
              const wishlisted = isWishlisted(item.id);
              return (
                <div key={item.id} className="furniture-card" id={`furniture-${item.id}`}>
                  <div className="furniture-img-wrap">
                    <Link to={`/furniture/${item.id}`}>
                      <img src={item.imageUrl} alt={item.name} className="furniture-img" />
                    </Link>
                    {item.originalPrice && (
                      <div className="sale-badge">Sale</div>
                    )}
                    {!item.inStock && (
                      <div className="out-of-stock-overlay">Out of Stock</div>
                    )}
                    <button
                      className={`wishlist-btn ${wishlisted ? 'wishlist-btn-active' : ''}`}
                      onClick={() => toggleWishlist(item)}
                      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                      id={`wishlist-${item.id}`}
                    >
                      <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="furniture-info">
                    <div className="furniture-meta-row">
                      <span className="furniture-brand">{item.brand}</span>
                      <div className="furniture-rating">
                        <Star size={11} fill="var(--gold-400)" color="var(--gold-400)" />
                        <span>{item.rating}</span>
                        <span style={{ color: 'var(--text-muted)' }}>({item.reviews})</span>
                      </div>
                    </div>
                    <Link to={`/furniture/${item.id}`} className="furniture-name">{item.name}</Link>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                      {item.style.slice(0, 2).map(s => <Badge key={s} label={s} variant="default" size="sm" />)}
                    </div>
                    <div className="furniture-price-row">
                      <div>
                        <span className="furniture-price">${item.price.toLocaleString()}</span>
                        {item.originalPrice && (
                          <span className="furniture-orig-price">${item.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                      <Link to={`/furniture/${item.id}`} className="view-btn" id={`view-${item.id}`}>View</Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="no-results">
              <Search size={48} style={{ color: 'var(--text-muted)', marginBottom: 16 }} />
              <h3>No items found</h3>
              <p>Try adjusting your search or filters.</p>
              <button className="filter-pill filter-pill-active" onClick={() => { setQuery(''); setActiveCategory('All'); setActiveStyle('All'); setPriceMax(5000); }} style={{ marginTop: 20 }}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .gallery-page { padding: 40px 0 80px; }
        .gallery-header { margin-bottom: 32px; }
        .ai-rec-banner {
          display: flex; align-items: center; gap: 16px;
          background: rgba(232,169,16,0.06); border: 1px solid var(--border-gold);
          border-radius: var(--radius-xl); padding: 18px 24px; margin-bottom: 28px;
        }
        .ai-rec-icon {
          width: 40px; height: 40px; border-radius: var(--radius-md);
          background: rgba(232,169,16,0.15); color: var(--gold-300);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .search-bar-wrap { display: flex; gap: 12px; margin-bottom: 20px; }
        .search-input-wrap { position: relative; flex: 1; }
        .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .search-input {
          width: 100%; padding: 12px 40px 12px 40px;
          background: var(--bg-tertiary); border: 1px solid var(--border-medium);
          border-radius: var(--radius-lg); color: var(--text-primary);
          font-size: var(--text-base);
        }
        .search-clear { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: var(--text-muted); cursor: pointer; }
        .filter-toggle-btn {
          display: flex; align-items: center; gap: 8px;
          background: var(--bg-tertiary); border: 1px solid var(--border-medium);
          color: var(--text-secondary); padding: 12px 20px;
          border-radius: var(--radius-lg); cursor: pointer;
          font-size: var(--text-sm); font-weight: 600; transition: all var(--transition-fast);
          white-space: nowrap;
        }
        .filter-toggle-btn:hover { border-color: var(--gold-400); color: var(--gold-300); }
        .filter-toggle-active { border-color: var(--gold-400); color: var(--gold-300); background: rgba(232,169,16,0.08); }
        .filter-panel {
          background: var(--glass-bg); backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border); border-radius: var(--radius-xl);
          padding: 24px; margin-bottom: 24px;
          display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;
          animation: scaleIn 0.2s ease;
        }
        .filter-group {}
        .filter-label { font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--gold-400); margin-bottom: 10px; }
        .filter-pills { display: flex; flex-wrap: wrap; gap: 6px; }
        .filter-pill {
          padding: 5px 12px; border-radius: var(--radius-full);
          font-size: var(--text-xs); font-weight: 600;
          border: 1px solid var(--border-subtle); background: var(--bg-tertiary);
          color: var(--text-muted); cursor: pointer; transition: all var(--transition-fast);
        }
        .filter-pill:hover { border-color: var(--gold-400); color: var(--gold-300); }
        .filter-pill-active { background: rgba(232,169,16,0.12); border-color: var(--gold-400); color: var(--gold-300); }
        .price-range {
          width: 100%; margin-top: 8px; accent-color: var(--gold-400);
          border: none; background: transparent; cursor: pointer;
        }
        .results-count { font-size: var(--text-sm); color: var(--text-muted); margin-bottom: 20px; }
        .furniture-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .furniture-card {
          background: var(--glass-bg); backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border); border-radius: var(--radius-xl);
          overflow: hidden; transition: all var(--transition-base);
        }
        .furniture-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-xl); border-color: var(--border-gold); }
        .furniture-img-wrap { position: relative; aspect-ratio: 1; overflow: hidden; }
        .furniture-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
        .furniture-card:hover .furniture-img { transform: scale(1.06); }
        .sale-badge {
          position: absolute; top: 10px; left: 10px;
          background: #ef4444; color: white;
          font-size: 10px; font-weight: 700; letter-spacing: 0.06em;
          padding: 4px 8px; border-radius: var(--radius-full);
        }
        .out-of-stock-overlay {
          position: absolute; inset: 0;
          background: rgba(0,0,0,0.45);
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; color: white; font-size: var(--text-sm);
          letter-spacing: 0.04em;
        }
        .wishlist-btn {
          position: absolute; top: 10px; right: 10px;
          width: 34px; height: 34px; border-radius: 50%;
          background: rgba(13,15,20,0.7); backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.15); color: white;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all var(--transition-fast);
        }
        .wishlist-btn:hover { background: rgba(201,132,143,0.8); }
        .wishlist-btn-active { background: rgba(201,132,143,0.7); color: white; border-color: #c9848f; }
        .furniture-info { padding: 16px; }
        .furniture-meta-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
        .furniture-brand { font-size: var(--text-xs); color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
        .furniture-rating { display: flex; align-items: center; gap: 3px; font-size: var(--text-xs); color: var(--text-secondary); }
        .furniture-name { font-weight: 600; font-size: var(--text-sm); color: var(--text-primary); text-decoration: none; display: block; margin-bottom: 6px; line-height: 1.3; }
        .furniture-name:hover { color: var(--gold-300); }
        .furniture-price-row { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; }
        .furniture-price { font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); }
        .furniture-orig-price { font-size: var(--text-sm); color: var(--text-muted); text-decoration: line-through; margin-left: 6px; }
        .view-btn {
          background: var(--bg-elevated); color: var(--text-primary);
          border: 1px solid var(--border-medium); border-radius: var(--radius-md);
          padding: 7px 14px; font-size: var(--text-xs); font-weight: 600;
          text-decoration: none; transition: all var(--transition-fast);
        }
        .view-btn:hover { border-color: var(--gold-400); color: var(--gold-300); }
        .no-results { text-align: center; padding: 80px 24px; color: var(--text-secondary); }
        @media (max-width: 1024px) { .furniture-grid { grid-template-columns: repeat(3, 1fr); } .filter-panel { grid-template-columns: 1fr; } }
        @media (max-width: 768px) { .furniture-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 480px) { .furniture-grid { grid-template-columns: 1fr; } }
      `}</style>
    </PageLayout>
  );
}
