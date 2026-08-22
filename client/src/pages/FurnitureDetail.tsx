import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, PiggyBank, Star, ChevronRight, Package, Ruler, Palette as PaletteIcon, Sparkles } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { furnitureData } from '../data/furniture';
import { useApp } from '../context/AppContext';

export default function FurnitureDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isWishlisted, addBudgetItem } = useApp();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [budgetAdded, setBudgetAdded] = useState(false);

  const item = furnitureData.find(f => f.id === id);
  const wishlisted = item ? isWishlisted(item.id) : false;
  const related = item ? furnitureData.filter(f => f.id !== item.id && f.category === item.category).slice(0, 4) : [];

  if (!item) {
    return (
      <PageLayout>
        <div style={{ textAlign: 'center', padding: '120px 24px' }}>
          <h2>Item not found</h2>
          <Link to="/furniture" style={{ color: 'var(--gold-300)', marginTop: 16, display: 'inline-block' }}>← Back to Gallery</Link>
        </div>
      </PageLayout>
    );
  }

  function handleToggleWishlist() {
    if (!item) return;
    if (wishlisted) removeFromWishlist(item.id);
    else addToWishlist(item);
  }

  function handleAddBudget() {
    if (!item) return;
    addBudgetItem({
      id: `budget-${item.id}-${Date.now()}`,
      name: item.name,
      category: item.category,
      amount: item.price,
    });
    setBudgetAdded(true);
    setTimeout(() => setBudgetAdded(false), 2000);
  }

  const allImgs = [item.imageUrl, ...item.gallery.filter(g => g !== item.imageUrl)];
  const discount = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;

  return (
    <PageLayout>
      <div className="detail-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <button className="breadcrumb-back" onClick={() => navigate(-1)} id="detail-back-btn">
              <ArrowLeft size={16} /> Back
            </button>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <Link to="/furniture" className="breadcrumb-link">Furniture</Link>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span style={{ color: 'var(--text-primary)', fontSize: 'var(--text-sm)' }}>{item.name}</span>
          </nav>

          <div className="detail-grid">
            {/* Images */}
            <div className="detail-images">
              <div className="detail-main-img-wrap">
                <img src={allImgs[activeImg]} alt={item.name} className="detail-main-img" />
                {discount > 0 && <div className="detail-discount-badge">-{discount}%</div>}
                {!item.inStock && <div className="detail-out-badge">Out of Stock</div>}
              </div>
              {allImgs.length > 1 && (
                <div className="detail-thumbs">
                  {allImgs.map((img, i) => (
                    <button
                      key={i}
                      className={`detail-thumb ${activeImg === i ? 'detail-thumb-active' : ''}`}
                      onClick={() => setActiveImg(i)}
                    >
                      <img src={img} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Panel */}
            <div className="detail-info">
              <div className="detail-brand-row">
                <span className="detail-brand">{item.brand}</span>
                <Badge label={item.category} variant="default" size="sm" />
              </div>

              <h1 className="detail-title">{item.name}</h1>

              <div className="detail-rating-row">
                <div className="detail-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14}
                      fill={i < Math.floor(item.rating) ? 'var(--gold-400)' : 'none'}
                      color="var(--gold-400)"
                    />
                  ))}
                </div>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  {item.rating} ({item.reviews} reviews)
                </span>
              </div>

              <div className="detail-price-row">
                <span className="detail-price">${item.price.toLocaleString()}</span>
                {item.originalPrice && (
                  <span className="detail-orig-price">${item.originalPrice.toLocaleString()}</span>
                )}
              </div>

              <p className="detail-description">{item.description}</p>

              {/* Colors */}
              <div className="detail-section">
                <p className="detail-section-label"><PaletteIcon size={14} /> Color / Finish</p>
                <div className="color-options">
                  {item.colors.map((color, i) => (
                    <button
                      key={color}
                      id={`color-${i}`}
                      className={`color-option ${selectedColor === i ? 'color-option-active' : ''}`}
                      onClick={() => setSelectedColor(i)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dimensions */}
              <div className="detail-section">
                <p className="detail-section-label"><Ruler size={14} /> Dimensions</p>
                <div className="dims-grid">
                  {(['width', 'height', 'depth'] as const).map(dim => (
                    <div key={dim} className="dim-card">
                      <span className="dim-value">{item.dimensions[dim]}</span>
                      <span className="dim-label">{dim.charAt(0).toUpperCase() + dim.slice(1)} ({item.dimensions.unit})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div className="detail-section">
                <p className="detail-section-label"><Package size={14} /> Material</p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{item.material}</p>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
                {item.tags.map(t => <Badge key={t} label={t} variant="default" size="sm" />)}
              </div>

              {/* Actions */}
              <div className="detail-actions">
                <Button
                  variant="gold"
                  size="lg"
                  disabled={!item.inStock}
                  onClick={handleAddBudget}
                  id="detail-add-budget"
                  fullWidth
                >
                  <PiggyBank size={18} />
                  {budgetAdded ? '✓ Added to Budget!' : 'Add to Budget'}
                </Button>
                <button
                  className={`detail-wishlist-btn ${wishlisted ? 'detail-wishlist-active' : ''}`}
                  onClick={handleToggleWishlist}
                  id="detail-wishlist-btn"
                >
                  <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* AI Insight */}
              <div className="detail-ai-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Sparkles size={14} style={{ color: 'var(--gold-400)' }} />
                  <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--gold-300)' }}>AI Design Insight</span>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  This {item.name} pairs beautifully with warm-toned wood accents and organic textiles.
                  Perfect for a {item.style[0]} aesthetic — consider adding a {item.category === 'Sofas' ? 'statement coffee table' : 'complementary floor lamp'} to complete the look.
                </p>
              </div>
            </div>
          </div>

          {/* Related Items */}
          {related.length > 0 && (
            <div className="related-section">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
                <h3>You May Also Like</h3>
                <Link to="/furniture" style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--gold-400)', fontSize: 'var(--text-sm)', fontWeight: 600, textDecoration: 'none' }}>
                  Browse All <ChevronRight size={14} />
                </Link>
              </div>
              <div className="related-grid">
                {related.map(r => (
                  <Link to={`/furniture/${r.id}`} key={r.id} className="related-card" id={`related-${r.id}`}>
                    <div className="related-img-wrap">
                      <img src={r.imageUrl} alt={r.name} className="related-img" />
                    </div>
                    <div className="related-info">
                      <p className="related-name">{r.name}</p>
                      <p className="related-price">${r.price.toLocaleString()}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .detail-page { padding: 32px 0 80px; }
        .breadcrumb { display: flex; align-items: center; gap: 10px; margin-bottom: 36px; }
        .breadcrumb-back {
          display: flex; align-items: center; gap: 6px;
          background: var(--bg-tertiary); border: 1px solid var(--border-subtle);
          color: var(--text-secondary); padding: 8px 14px;
          border-radius: var(--radius-md); cursor: pointer; font-size: var(--text-sm);
          transition: all var(--transition-fast);
        }
        .breadcrumb-back:hover { border-color: var(--gold-400); color: var(--gold-300); }
        .breadcrumb-link { font-size: var(--text-sm); color: var(--text-muted); text-decoration: none; }
        .breadcrumb-link:hover { color: var(--gold-300); }
        .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; margin-bottom: 80px; }
        .detail-images {}
        .detail-main-img-wrap { position: relative; border-radius: var(--radius-2xl); overflow: hidden; aspect-ratio: 1; margin-bottom: 12px; }
        .detail-main-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .detail-main-img-wrap:hover .detail-main-img { transform: scale(1.03); }
        .detail-discount-badge {
          position: absolute; top: 16px; left: 16px;
          background: #ef4444; color: white; font-weight: 700;
          font-size: var(--text-sm); padding: 5px 12px; border-radius: var(--radius-full);
        }
        .detail-out-badge {
          position: absolute; inset: 0;
          background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center;
          color: white; font-weight: 700; font-size: var(--text-xl);
        }
        .detail-thumbs { display: flex; gap: 10px; }
        .detail-thumb {
          width: 80px; height: 80px; border-radius: var(--radius-lg); overflow: hidden;
          border: 2px solid transparent; cursor: pointer; transition: all var(--transition-fast); background: none;
        }
        .detail-thumb img { width: 100%; height: 100%; object-fit: cover; }
        .detail-thumb-active { border-color: var(--gold-400); }
        .detail-info {}
        .detail-brand-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .detail-brand { font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gold-400); }
        .detail-title { font-size: clamp(1.8rem, 2.5vw, 2.5rem); margin-bottom: 16px; line-height: 1.2; }
        .detail-rating-row { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
        .detail-stars { display: flex; gap: 3px; }
        .detail-price-row { margin-bottom: 24px; }
        .detail-price { font-size: var(--text-4xl); font-weight: 800; color: var(--text-primary); font-family: var(--font-display); }
        .detail-orig-price { font-size: var(--text-xl); color: var(--text-muted); text-decoration: line-through; margin-left: 12px; }
        .detail-description { font-size: var(--text-base); color: var(--text-secondary); line-height: 1.7; margin-bottom: 28px; }
        .detail-section { margin-bottom: 24px; }
        .detail-section-label { display: flex; align-items: center; gap: 6px; font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 10px; }
        .color-options { display: flex; flex-wrap: wrap; gap: 8px; }
        .color-option {
          padding: 7px 14px; border-radius: var(--radius-full);
          border: 1px solid var(--border-medium); background: var(--bg-tertiary);
          color: var(--text-secondary); font-size: var(--text-xs); font-weight: 600;
          cursor: pointer; transition: all var(--transition-fast);
        }
        .color-option:hover { border-color: var(--gold-400); color: var(--gold-300); }
        .color-option-active { border-color: var(--gold-400); background: rgba(232,169,16,0.12); color: var(--gold-300); }
        .dims-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .dim-card {
          background: var(--bg-tertiary); border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md); padding: 12px; text-align: center;
        }
        .dim-value { display: block; font-size: var(--text-xl); font-weight: 700; color: var(--text-primary); }
        .dim-label { font-size: 10px; color: var(--text-muted); margin-top: 2px; text-transform: capitalize; }
        .detail-actions { display: flex; gap: 12px; margin-bottom: 24px; }
        .detail-wishlist-btn {
          width: 54px; flex-shrink: 0;
          background: var(--bg-tertiary); border: 1px solid var(--border-medium);
          border-radius: var(--radius-lg); color: var(--text-secondary);
          display: flex; align-items: center; justify-content: center; cursor: pointer;
          transition: all var(--transition-fast);
        }
        .detail-wishlist-btn:hover { border-color: #c9848f; color: #c9848f; }
        .detail-wishlist-active { border-color: #c9848f; color: #c9848f; background: rgba(201,132,143,0.1); }
        .detail-ai-box {
          background: rgba(232,169,16,0.06); border: 1px solid var(--border-gold);
          border-radius: var(--radius-xl); padding: 18px;
        }
        .related-section { border-top: 1px solid var(--border-subtle); padding-top: 60px; }
        .related-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .related-card { text-decoration: none; border-radius: var(--radius-xl); overflow: hidden; background: var(--glass-bg); border: 1px solid var(--glass-border); transition: all var(--transition-base); }
        .related-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-xl); border-color: var(--border-gold); }
        .related-img-wrap { aspect-ratio: 1; overflow: hidden; }
        .related-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .related-card:hover .related-img { transform: scale(1.06); }
        .related-info { padding: 14px; }
        .related-name { font-weight: 600; font-size: var(--text-sm); color: var(--text-primary); margin-bottom: 4px; }
        .related-price { font-weight: 700; color: var(--gold-300); }
        @media (max-width: 900px) { .detail-grid { grid-template-columns: 1fr; gap: 32px; } .related-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </PageLayout>
  );
}
