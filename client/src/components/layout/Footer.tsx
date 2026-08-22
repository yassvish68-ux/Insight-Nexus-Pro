import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, ExternalLink, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container footer-inner">
        {/* Main Brand Column */}
        <div className="footer-brand-col">
          <div className="footer-brand-header">
            <div className="footer-logo-badge">
              <Sparkles size={16} />
            </div>
            <div className="brand-title">
              INSIGHTS <span className="gradient-gold-text">NEXSUS PRO</span>
            </div>
          </div>
          <p className="footer-tagline-text">
            "Visualize Your Space. Design Your Dream."
          </p>
          <p className="footer-desc">
            Empowering homeowners and designers to reimagine interior spaces using next-generation AI, discover verified furniture, and seamlessly purchase from leading retailers at the best prices.
          </p>
          <div className="retailer-disclaimer-pill">
            <ShieldCheck size={14} />
            <span>Direct Retailer Redirection • Zero Markup Guarantee</span>
          </div>
        </div>

        {/* Links Columns */}
        <div className="footer-links-grid">
          <div className="footer-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul>
              <li><Link to="/home">Home Dashboard</Link></li>
              <li><Link to="/design-studio">AI Design Studio</Link></li>
              <li><Link to="/my-designs">Saved Designs</Link></li>
              <li><Link to="/products">Price Comparison</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Supported Retailers</h4>
            <ul>
              <li><a href="https://www.amazon.in" target="_blank" rel="noopener noreferrer">Amazon India <ExternalLink size={11} /></a></li>
              <li><a href="https://www.flipkart.com" target="_blank" rel="noopener noreferrer">Flipkart <ExternalLink size={11} /></a></li>
              <li><a href="https://www.pepperfry.com" target="_blank" rel="noopener noreferrer">Pepperfry <ExternalLink size={11} /></a></li>
              <li><a href="https://www.urbanladder.com" target="_blank" rel="noopener noreferrer">Urban Ladder <ExternalLink size={11} /></a></li>
              <li><a href="https://www.ikea.com" target="_blank" rel="noopener noreferrer">IKEA <ExternalLink size={11} /></a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Legal & Security</h4>
            <ul>
              <li><a href="#disclaimer">Retailer Disclaimer</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#security">AI Safety & Data Retention</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mandatory Retailer Notice */}
      <div className="footer-disclaimer-bar">
        <div className="container disclaimer-content">
          <p>
            <strong>Important Notice:</strong> Insights Nexsus Pro provides AI visual design rendering and multi-retailer price aggregation. When purchasing, you will be redirected to the selected official e-commerce website (Amazon, Flipkart, Pepperfry, Urban Ladder, IKEA) to complete checkout. Product availability, prices, and shipping are subject to respective retailer policies.
          </p>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="footer-bottom-bar">
        <div className="container bottom-bar-inner">
          <p>© {new Date().getFullYear()} Insights Nexsus Pro. All rights reserved.</p>
          <p className="built-with">
            Engineered with <Heart size={13} style={{ color: '#ef4444' }} /> for beautiful spaces.
          </p>
        </div>
      </div>

      <style>{`
        .footer-container {
          background: #070d1e;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          padding-top: 56px;
        }
        .footer-inner {
          display: grid;
          grid-template-columns: 1.2fr 2fr;
          gap: 48px;
          padding-bottom: 48px;
        }
        .footer-brand-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .footer-logo-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b132b;
        }
        .footer-tagline-text {
          color: #e8a910;
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-size: 0.95rem;
          margin-bottom: 12px;
        }
        .footer-desc {
          font-size: 0.85rem;
          line-height: 1.6;
          color: #94a3b8;
          margin-bottom: 18px;
        }
        .retailer-disclaimer-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(200, 134, 10, 0.1);
          border: 1px solid rgba(200, 134, 10, 0.25);
          color: #fbd561;
          font-size: 0.76rem;
          font-weight: 600;
        }
        .footer-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .footer-col-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #f4f1ea;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-col a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.84rem;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: color 0.18s ease;
        }
        .footer-col a:hover {
          color: #e8a910;
        }
        .footer-disclaimer-bar {
          background: rgba(0, 0, 0, 0.35);
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          padding: 16px 0;
        }
        .disclaimer-content p {
          font-size: 0.76rem;
          line-height: 1.6;
          color: #64748b;
        }
        .disclaimer-content strong {
          color: #cbd5e1;
        }
        .footer-bottom-bar {
          padding: 18px 0;
          font-size: 0.78rem;
          color: #64748b;
        }
        .bottom-bar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .built-with {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        @media (max-width: 860px) {
          .footer-inner {
            grid-template-columns: 1fr;
          }
          .footer-links-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 520px) {
          .footer-links-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
