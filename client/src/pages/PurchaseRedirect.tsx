import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag, ExternalLink, ShieldCheck, CheckCircle2,
  ChevronRight, ArrowLeft, PackageCheck, RefreshCw
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';
import { calculatePriceSummary } from '../services/retailerService';

export default function PurchaseRedirect() {
  const { selectedFurniture, selectedDecor, selectedRetailers } = useDesign();
  const { showToast } = useToast();
  const [redirectedIds, setRedirectedIds] = useState<Set<string>>(new Set());

  const allItems = [...selectedFurniture, ...selectedDecor].map(entry => ({
    item: entry.product,
    quantity: entry.quantity,
  }));

  const priceSummary = calculatePriceSummary(allItems, selectedRetailers);

  const handleBuyNow = (productId: string, productName: string, retailerName: string, url: string) => {
    setRedirectedIds(prev => new Set(prev).add(productId));
    showToast(`Redirecting to ${retailerName} for ${productName}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleOpenAllForRetailer = (retailerName: string, items: typeof priceSummary.itemsByRetailer[0]['items']) => {
    items.forEach(({ product, priceInfo }) => {
      setRedirectedIds(prev => new Set(prev).add(product.id));
      window.open(priceInfo.productUrl, '_blank', 'noopener,noreferrer');
    });
    showToast(`Opened ${items.length} ${retailerName} tabs!`, 'success');
  };

  return (
    <PageLayout>
      <div className="purchase-page container">
        {/* Breadcrumb */}
        <div className="purchase-breadcrumb">
          <Link to="/design-studio">1. Studio</Link>
          <ChevronRight size={14} />
          <Link to="/design-result">2. AI Room</Link>
          <ChevronRight size={14} />
          <Link to="/products">3. Compare Prices</Link>
          <ChevronRight size={14} />
          <span className="crumb-active">4. Purchase Redirection</span>
        </div>

        {/* Header */}
        <div className="purchase-header">
          <div>
            <div className="purchase-pill">
              <PackageCheck size={14} />
              <span>Verified Direct Retailer Routing</span>
            </div>
            <h1 className="purchase-title">Your Design Shopping List</h1>
            <p className="purchase-subtitle">
              Review your customized room furnishings and proceed to official retailer checkout portals (Amazon, Flipkart, Pepperfry, Urban Ladder & IKEA) with zero intermediary markup.
            </p>
          </div>

          <div className="order-total-card">
            <span className="total-label">Grand Total ({priceSummary.itemCount} items)</span>
            <strong className="total-val gradient-gold-text">₹{priceSummary.finalSelectedTotal.toLocaleString('en-IN')}</strong>
            <span className="savings-tag">Total Savings: ₹{priceSummary.totalSavings.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Mandatory Retailer Notice Banner */}
        <div className="disclaimer-callout-banner">
          <ShieldCheck size={24} className="text-gold flex-shrink-0" />
          <div className="disclaimer-text">
            <strong>Official Retailer Redirection Disclaimer:</strong>
            <p>
              Insights Nexsus Pro does not process payments or collect credit card details. When you click <strong>"Buy Now"</strong>, you will be redirected directly to the respective verified merchant's product page to place your order securely under standard retailer warranty and return policies.
            </p>
          </div>
        </div>

        {/* Grouped Products by Retailer */}
        <div className="retailers-orders-container">
          {priceSummary.itemsByRetailer.length === 0 ? (
            <div className="empty-cart-card">
              <ShoppingBag size={48} className="text-gold" />
              <h3>Your Shopping List is Empty</h3>
              <p>Please return to the Design Studio and add furnishings to your room concept.</p>
              <Link to="/design-studio" className="btn-primary-hero">Open Design Studio</Link>
            </div>
          ) : (
            priceSummary.itemsByRetailer.map(pkg => (
              <div key={pkg.retailerId} className="retailer-order-group">
                <div className="order-group-header">
                  <div className="retailer-branding-row">
                    <span className="retailer-symbol">🛍️</span>
                    <div>
                      <h3 className="retailer-heading">{pkg.retailerName} Shipment</h3>
                      <span className="shipment-count">{pkg.items.length} item{pkg.items.length > 1 ? 's' : ''} in this package</span>
                    </div>
                  </div>

                  <div className="group-right-action">
                    <span className="group-subtotal">Package Total: <strong>₹{pkg.subtotal.toLocaleString('en-IN')}</strong></span>
                    <button
                      type="button"
                      className="btn-open-group"
                      onClick={() => handleOpenAllForRetailer(pkg.retailerName, pkg.items)}
                    >
                      <ExternalLink size={14} />
                      <span>Open All on {pkg.retailerName}</span>
                    </button>
                  </div>
                </div>

                {/* Items in this retailer group */}
                <div className="group-items-list">
                  {pkg.items.map(({ product, priceInfo, quantity }) => {
                    const hasVisited = redirectedIds.has(product.id);

                    return (
                      <div key={product.id} className="checkout-item-row">
                        <img src={product.imageUrl} alt={product.name} className="checkout-item-thumb" />

                        <div className="checkout-item-details">
                          <span className="checkout-brand">{product.brand} • {product.category}</span>
                          <h4 className="checkout-name">{product.name}</h4>
                          <span className="checkout-delivery">Est. Delivery: {priceInfo.deliveryDays} business days</span>
                        </div>

                        <div className="checkout-qty-col">
                          <span className="qty-label">Quantity</span>
                          <strong className="qty-value">{quantity}</strong>
                        </div>

                        <div className="checkout-price-col">
                          <span className="unit-price">₹{priceInfo.price.toLocaleString('en-IN')} each</span>
                          <strong className="subtotal-price">₹{(priceInfo.price * quantity).toLocaleString('en-IN')}</strong>
                        </div>

                        <div className="checkout-action-col">
                          <button
                            type="button"
                            className={`btn-buy-now ${hasVisited ? 'btn-visited' : ''}`}
                            onClick={() => handleBuyNow(product.id, product.name, priceInfo.retailerName, priceInfo.productUrl)}
                          >
                            {hasVisited ? (
                              <>
                                <CheckCircle2 size={15} />
                                <span>Re-Open {priceInfo.retailerName}</span>
                              </>
                            ) : (
                              <>
                                <span>Buy Now</span>
                                <ExternalLink size={14} />
                              </>
                            )}
                          </button>
                          {priceInfo.isBestPrice && (
                            <span className="best-rate-tag">★ Verified Best Rate</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bottom Actions Row */}
        <div className="purchase-bottom-actions">
          <Link to="/products" className="btn-back-link">
            <ArrowLeft size={16} />
            <span>Back to Price Comparison</span>
          </Link>
          <Link to="/design-studio" className="btn-restart-studio">
            <RefreshCw size={16} />
            <span>Design Another Room</span>
          </Link>
        </div>
      </div>

      <style>{`
        .purchase-page {
          padding-top: 28px;
          padding-bottom: 80px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .purchase-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #64748b;
        }
        .purchase-breadcrumb a {
          color: #94a3b8;
          text-decoration: none;
        }
        .crumb-active {
          color: #e8a910;
          font-weight: 700;
        }
        .purchase-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          flex-wrap: wrap;
        }
        .purchase-pill {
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
        .purchase-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 800;
          color: #f4f1ea;
          margin-bottom: 6px;
        }
        .purchase-subtitle {
          font-size: 0.88rem;
          color: #94a3b8;
          max-width: 680px;
          line-height: 1.5;
        }
        .order-total-card {
          background: #111a36;
          border: 1px solid rgba(200, 134, 10, 0.4);
          border-radius: 16px;
          padding: 16px 24px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
        }
        .total-label {
          font-size: 0.76rem;
          color: #cbd5e1;
        }
        .total-val {
          font-size: 1.6rem;
          font-weight: 800;
        }
        .savings-tag {
          font-size: 0.72rem;
          color: #86c894;
          font-weight: 700;
        }

        /* Disclaimer */
        .disclaimer-callout-banner {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: rgba(200, 134, 10, 0.1);
          border: 1px solid rgba(200, 134, 10, 0.3);
          border-radius: 16px;
          padding: 18px 22px;
        }
        .disclaimer-text strong {
          color: #fbd561;
          font-size: 0.85rem;
          display: block;
          margin-bottom: 4px;
        }
        .disclaimer-text p {
          font-size: 0.8rem;
          color: #cbd5e1;
          line-height: 1.55;
        }

        /* Groups */
        .retailers-orders-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .retailer-order-group {
          background: rgba(17, 26, 54, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        .order-group-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 24px;
          background: rgba(11, 19, 43, 0.85);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          flex-wrap: wrap;
          gap: 14px;
        }
        .retailer-branding-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .retailer-symbol {
          font-size: 1.5rem;
        }
        .retailer-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.2rem;
          color: #f4f1ea;
        }
        .shipment-count {
          font-size: 0.75rem;
          color: #94a3b8;
        }
        .group-right-action {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .group-subtotal {
          font-size: 0.82rem;
          color: #94a3b8;
        }
        .group-subtotal strong {
          color: #e8a910;
          font-size: 1rem;
        }
        .btn-open-group {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #f4f1ea;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-open-group:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(200, 134, 10, 0.4);
        }

        /* Items */
        .group-items-list {
          display: flex;
          flex-direction: column;
          divide-y: 1px solid rgba(255, 255, 255, 0.05);
        }
        .checkout-item-row {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 18px 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }
        .checkout-item-thumb {
          width: 72px;
          height: 72px;
          border-radius: 10px;
          object-fit: cover;
        }
        .checkout-item-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .checkout-brand {
          font-size: 0.7rem;
          color: #e8a910;
          font-weight: 700;
          text-transform: uppercase;
        }
        .checkout-name {
          font-size: 0.95rem;
          color: #f4f1ea;
          font-weight: 600;
        }
        .checkout-delivery {
          font-size: 0.72rem;
          color: #94a3b8;
        }
        .checkout-qty-col {
          text-align: center;
          min-width: 60px;
        }
        .qty-label { font-size: 0.68rem; color: #64748b; display: block; }
        .qty-value { font-size: 1rem; color: #f4f1ea; }
        .checkout-price-col {
          text-align: right;
          min-width: 110px;
        }
        .unit-price { font-size: 0.7rem; color: #64748b; display: block; }
        .subtotal-price { font-size: 1.05rem; color: #fbd561; font-weight: 800; }
        .checkout-action-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }
        .btn-buy-now {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 9px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-size: 0.85rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(200, 134, 10, 0.35);
          transition: transform 0.18s ease;
        }
        .btn-buy-now:hover {
          transform: translateY(-2px);
        }
        .btn-visited {
          background: rgba(107, 143, 113, 0.25);
          border: 1px solid #86c894;
          color: #86c894;
          box-shadow: none;
        }
        .best-rate-tag {
          font-size: 0.65rem;
          color: #86c894;
          font-weight: 700;
        }

        .purchase-bottom-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
        }
        .btn-back-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.85rem;
        }
        .btn-restart-studio {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 18px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #f4f1ea;
          font-weight: 600;
          font-size: 0.85rem;
          text-decoration: none;
        }
        .empty-cart-card {
          text-align: center;
          padding: 60px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        @media (max-width: 860px) {
          .checkout-item-row {
            flex-wrap: wrap;
            gap: 12px;
          }
          .checkout-action-col {
            width: 100%;
            align-items: stretch;
          }
          .btn-buy-now { justify-content: center; }
        }
      `}</style>
    </PageLayout>
  );
}
