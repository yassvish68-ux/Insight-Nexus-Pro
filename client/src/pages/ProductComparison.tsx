import { useNavigate, Link } from 'react-router-dom';
import {
  ShoppingBag, ShieldCheck, ArrowRight,
  ChevronRight, Star, DollarSign,
  TrendingDown, Truck
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';
import { calculatePriceSummary } from '../services/retailerService';
import type { RetailerPrice } from '../data/catalog';

export default function ProductComparison() {
  const {
    selectedFurniture, selectedDecor,
    selectedRetailers, setRetailerForProduct
  } = useDesign();

  const { showToast } = useToast();
  const navigate = useNavigate();

  const allItems = [...selectedFurniture, ...selectedDecor].map(entry => ({
    item: entry.product,
    quantity: entry.quantity,
  }));

  const priceSummary = calculatePriceSummary(allItems, selectedRetailers);

  const handleSelectRetailer = (productId: string, retailer: RetailerPrice) => {
    setRetailerForProduct(productId, retailer);
    showToast(`Selected ${retailer.retailerName} for ${retailer.productUrl ? 'best rate' : ''}`, 'info');
  };

  return (
    <PageLayout>
      <div className="comparison-page container">
        {/* Breadcrumb */}
        <div className="comp-breadcrumb">
          <Link to="/design-studio">1. Studio</Link>
          <ChevronRight size={14} />
          <Link to="/design-result">2. AI Room</Link>
          <ChevronRight size={14} />
          <span className="crumb-active">3. Compare Retailer Prices</span>
          <ChevronRight size={14} />
          <span>4. Purchase</span>
        </div>

        {/* Header */}
        <div className="comp-header">
          <div>
            <div className="comp-badge">
              <ShoppingBag size={14} />
              <span>Multi-Retailer Price Comparison Engine</span>
            </div>
            <h1 className="comp-title">Compare Retailer Prices & Save</h1>
            <p className="comp-subtitle">
              We scanned leading e-commerce platforms (Amazon, Flipkart, Pepperfry, Urban Ladder & IKEA) to find the absolute lowest prices and fastest delivery times for each product in your room.
            </p>
          </div>

          <div className="savings-highlight-pill">
            <TrendingDown size={18} className="text-emerald" />
            <div>
              <span className="savings-label">Max Potential Savings</span>
              <strong className="savings-amount">₹{priceSummary.totalSavings.toLocaleString('en-IN')}</strong>
            </div>
          </div>
        </div>

        {/* Main Content: Products List on Left, Price Summary on Right */}
        <div className="comp-layout-grid">
          {/* Products Comparison List */}
          <div className="comp-products-col">
            {allItems.length === 0 ? (
              <div className="no-products-box">
                <p>No furniture or decor items placed in room yet.</p>
                <Link to="/design-studio" className="btn-primary-hero">Add Items in Studio</Link>
              </div>
            ) : (
              allItems.map(({ item, quantity }) => {
                const activeRetailer = selectedRetailers[item.id] || item.retailers[0];

                return (
                  <div key={item.id} className="comp-item-card">
                    {/* Item Info Banner */}
                    <div className="item-card-top">
                      <img src={item.imageUrl} alt={item.name} className="item-card-thumb" />
                      <div className="item-card-info">
                        <div className="item-type-badge">{item.type.toUpperCase()} • {item.category}</div>
                        <h3 className="item-name-heading">{item.name}</h3>
                        <div className="item-brand-rating">
                          <span>Brand: <strong>{item.brand}</strong></span>
                          <span>•</span>
                          <div className="rating-flex">
                            <Star size={12} fill="#e8a910" color="#e8a910" />
                            <span>{item.rating}</span>
                          </div>
                          <span>•</span>
                          <span>Qty: <strong>{quantity}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Retailer Comparison Options Grid */}
                    <div className="retailers-options-grid">
                      {item.retailers.map((r) => {
                        const isChosen = activeRetailer.retailerId === r.retailerId;

                        return (
                          <div
                            key={r.retailerId}
                            className={`retailer-card ${isChosen ? 'retailer-card-chosen' : ''} ${r.isBestPrice ? 'retailer-has-best' : ''}`}
                            onClick={() => handleSelectRetailer(item.id, r)}
                          >
                            <div className="retailer-card-header">
                              <div className="retailer-name-row">
                                <span className="radio-dot">{isChosen && <span className="radio-inner" />}</span>
                                <strong>{r.retailerName}</strong>
                              </div>

                              {r.isBestPrice && (
                                <span className="best-price-badge">
                                  <ShieldCheck size={11} />
                                  BEST PRICE
                                </span>
                              )}
                            </div>

                            <div className="retailer-price-row">
                              <span className="price-bold">₹{r.price.toLocaleString('en-IN')}</span>
                              {r.originalPrice && (
                                <span className="price-strikethrough">₹{r.originalPrice.toLocaleString('en-IN')}</span>
                              )}
                            </div>

                            <div className="delivery-info-line">
                              <Truck size={12} />
                              <span>Delivery in {r.deliveryDays} business days</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Sticky Price Summary Sidebar */}
          <aside className="comp-summary-col">
            <div className="summary-sticky-card">
              <h3 className="summary-title">
                <DollarSign size={18} className="text-gold" />
                <span>Price & Order Summary</span>
              </h3>

              <div className="summary-lines-group">
                <div className="summary-line">
                  <span>Furniture Total ({selectedFurniture.length} items):</span>
                  <strong>₹{priceSummary.furnitureSubtotal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="summary-line">
                  <span>Decor Total ({selectedDecor.length} items):</span>
                  <strong>₹{priceSummary.decorSubtotal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="summary-line">
                  <span>Catalog Retail Price:</span>
                  <span className="strike-text">₹{priceSummary.totalBeforeSavings.toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-line savings-line">
                  <span className="text-emerald font-semibold">Total Verified Savings:</span>
                  <strong className="text-emerald">-₹{priceSummary.totalSavings.toLocaleString('en-IN')}</strong>
                </div>

                <div className="summary-hr" />

                <div className="summary-line total-main-line">
                  <span>Final Estimated Total:</span>
                  <strong className="gradient-gold-text">₹{priceSummary.finalSelectedTotal.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              {/* Connected Retailer Packages Preview */}
              <div className="retailer-packages-list">
                <span className="packages-label">Shipments by Retailer:</span>
                {priceSummary.itemsByRetailer.map(pkg => (
                  <div key={pkg.retailerId} className="package-pill">
                    <div>
                      <strong>{pkg.retailerName}</strong>
                      <small>{pkg.items.length} item{pkg.items.length > 1 ? 's' : ''}</small>
                    </div>
                    <span className="package-amount">₹{pkg.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              {/* Confirm & Continue Button */}
              <button
                type="button"
                className="btn-confirm-continue"
                onClick={() => navigate('/purchase')}
                id="confirm-continue-btn"
              >
                <span>Confirm & Continue</span>
                <ArrowRight size={18} />
              </button>

              <div className="comp-disclaimer-note">
                <ShieldCheck size={14} />
                <span>Zero hidden fees. We route you directly to official retailer carts with discount codes applied.</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .comparison-page {
          padding-top: 28px;
          padding-bottom: 80px;
        }
        .comp-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 20px;
        }
        .comp-breadcrumb a {
          color: #94a3b8;
          text-decoration: none;
        }
        .crumb-active {
          color: #e8a910;
          font-weight: 700;
        }
        .comp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }
        .comp-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(200, 134, 10, 0.12);
          border: 1px solid rgba(200, 134, 10, 0.35);
          color: #fbd561;
          font-size: 0.74rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .comp-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 800;
          color: #f4f1ea;
          margin-bottom: 6px;
        }
        .comp-subtitle {
          font-size: 0.88rem;
          color: #94a3b8;
          max-width: 680px;
          line-height: 1.5;
        }
        .savings-highlight-pill {
          background: rgba(107, 143, 113, 0.15);
          border: 1px solid rgba(107, 143, 113, 0.4);
          border-radius: 14px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .savings-label {
          display: block;
          font-size: 0.72rem;
          color: #cbd5e1;
        }
        .savings-amount {
          font-size: 1.25rem;
          color: #86c894;
        }

        /* Layout */
        .comp-layout-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 32px;
          align-items: start;
        }
        .comp-products-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .comp-item-card {
          background: rgba(17, 26, 54, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
        }
        .item-card-top {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 18px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .item-card-thumb {
          width: 80px;
          height: 80px;
          border-radius: 12px;
          object-fit: cover;
        }
        .item-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-type-badge {
          font-size: 0.68rem;
          font-weight: 700;
          color: #e8a910;
          letter-spacing: 0.05em;
        }
        .item-name-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.15rem;
          color: #f4f1ea;
        }
        .item-brand-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.76rem;
          color: #94a3b8;
        }
        .rating-flex {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #f4f1ea;
        }

        /* Retailers Grid */
        .retailers-options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
          gap: 12px;
        }
        .retailer-card {
          background: rgba(11, 19, 43, 0.8);
          border: 2px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 14px;
          cursor: pointer;
          transition: all 0.18s ease;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .retailer-card:hover {
          border-color: rgba(200, 134, 10, 0.4);
          transform: translateY(-2px);
        }
        .retailer-card-chosen {
          border-color: #e8a910 !important;
          background: #111c3d;
          box-shadow: 0 0 16px rgba(232, 169, 16, 0.2);
        }
        .retailer-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .retailer-name-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: #f4f1ea;
        }
        .radio-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .retailer-card-chosen .radio-dot {
          border-color: #e8a910;
        }
        .radio-inner {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #e8a910;
        }
        .best-price-badge {
          background: rgba(107, 143, 113, 0.25);
          border: 1px solid rgba(107, 143, 113, 0.5);
          color: #86c894;
          font-size: 0.65rem;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 4px;
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }
        .retailer-price-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .price-bold {
          font-size: 1.05rem;
          font-weight: 800;
          color: #f4f1ea;
        }
        .retailer-card-chosen .price-bold {
          color: #fbd561;
        }
        .price-strikethrough {
          font-size: 0.75rem;
          color: #64748b;
          text-decoration: line-through;
        }
        .delivery-info-line {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.7rem;
          color: #94a3b8;
        }

        /* Summary Sidebar */
        .comp-summary-col {
          position: sticky;
          top: 96px;
        }
        .summary-sticky-card {
          background: #111a36;
          border: 1px solid rgba(200, 134, 10, 0.35);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .summary-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.2rem;
          color: #f4f1ea;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .summary-lines-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: rgba(11, 19, 43, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          padding: 16px;
        }
        .summary-line {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          color: #94a3b8;
        }
        .strike-text {
          text-decoration: line-through;
          color: #64748b;
        }
        .savings-line {
          color: #86c894;
        }
        .summary-hr {
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
          margin: 4px 0;
        }
        .total-main-line {
          font-size: 0.95rem;
          color: #f4f1ea;
          font-weight: 700;
        }
        .total-main-line strong {
          font-size: 1.3rem;
        }
        .retailer-packages-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .packages-label {
          font-size: 0.74rem;
          color: #94a3b8;
          font-weight: 700;
          text-transform: uppercase;
        }
        .package-pill {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(11, 19, 43, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 8px 12px;
        }
        .package-pill strong { font-size: 0.8rem; color: #f4f1ea; display: block; }
        .package-pill small { font-size: 0.68rem; color: #94a3b8; }
        .package-amount { font-size: 0.82rem; font-weight: 700; color: #e8a910; }

        .btn-confirm-continue {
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
          box-shadow: 0 4px 18px rgba(200, 134, 10, 0.4);
          transition: transform 0.18s ease;
        }
        .btn-confirm-continue:hover {
          transform: translateY(-2px);
        }
        .comp-disclaimer-note {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.72rem;
          color: #64748b;
          line-height: 1.45;
        }

        @media (max-width: 980px) {
          .comp-layout-grid { grid-template-columns: 1fr; }
          .comp-summary-col { position: static; }
        }
      `}</style>
    </PageLayout>
  );
}
