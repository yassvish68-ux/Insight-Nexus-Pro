import { useNavigate, Link } from 'react-router-dom';
import {
  FolderHeart, Wand2, Eye, Edit3, Trash2, Download,
  Calendar
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import { useDesign } from '../context/DesignContext';
import { useToast } from '../context/ToastContext';

export default function MyDesigns() {
  const { savedDesigns, deleteSavedDesign, setCurrentDesign } = useDesign();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleView = (design: typeof savedDesigns[0]) => {
    setCurrentDesign(design);
    navigate('/design-result');
  };

  const handleEdit = (design: typeof savedDesigns[0]) => {
    setCurrentDesign(design);
    navigate('/design-studio');
  };

  const handleDelete = (id: string, style: string) => {
    deleteSavedDesign(id);
    showToast(`Deleted ${style} design project`, 'info');
  };

  const handleDownload = (imageUrl: string, name: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${name.toLowerCase().replace(/\s+/g, '-')}-design.jpg`;
    link.target = '_blank';
    link.click();
    showToast('Download started!', 'success');
  };

  return (
    <PageLayout>
      <div className="mydesigns-page container">
        {/* Header */}
        <div className="mydesigns-header">
          <div>
            <div className="mydesigns-badge">
              <FolderHeart size={14} />
              <span>Personal Room Portfolio</span>
            </div>
            <h1 className="mydesigns-title">My Saved Designs</h1>
            <p className="mydesigns-subtitle">
              Browse, re-render, download, and resume shopping for your previously generated interior concepts.
            </p>
          </div>

          <Link to="/design-studio" className="btn-new-design">
            <Wand2 size={16} />
            <span>Create New Design</span>
          </Link>
        </div>

        {/* Designs Grid */}
        {savedDesigns.length === 0 ? (
          <div className="empty-portfolio-card">
            <FolderHeart size={54} className="text-gold" />
            <h2>No Saved Designs Yet</h2>
            <p>You haven't saved any room concepts. Create your first redesign in the AI Design Studio.</p>
            <Link to="/design-studio" className="btn-primary-hero">
              <Wand2 size={18} />
              <span>Launch Design Studio</span>
            </Link>
          </div>
        ) : (
          <div className="designs-portfolio-grid">
            {savedDesigns.map((design) => (
              <div key={design.id} className="portfolio-card">
                {/* Visual Media Header */}
                <div className="portfolio-media">
                  <img src={design.generatedImage} alt={design.style} className="portfolio-main-img" />
                  <div className="style-tag-overlay">{design.style}</div>
                  <div className="room-type-overlay">{design.roomType}</div>
                </div>

                {/* Original Room Comparison Thumbnail */}
                <div className="original-thumb-strip">
                  <div className="thumb-item">
                    <img src={design.originalImage} alt="Original" />
                    <span>Original Room</span>
                  </div>
                  <div className="thumb-arrow">➔</div>
                  <div className="thumb-item">
                    <img src={design.generatedImage} alt="AI Concept" />
                    <span>AI Redesign</span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="portfolio-body">
                  <div className="portfolio-meta-row">
                    <span className="meta-date">
                      <Calendar size={13} />
                      {new Date(design.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="meta-budget">
                      ₹{design.estimatedCost.total.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <p className="portfolio-summary-text">
                    {design.selectedFurniture.length} Furniture pieces • {design.selectedDecor.length} Decor items
                  </p>

                  {/* Actions Grid */}
                  <div className="portfolio-actions-grid">
                    <button
                      type="button"
                      className="btn-portfolio-main"
                      onClick={() => handleView(design)}
                    >
                      <Eye size={15} />
                      <span>View Slider</span>
                    </button>
                    <button
                      type="button"
                      className="btn-portfolio-icon"
                      onClick={() => handleEdit(design)}
                      title="Edit in Design Studio"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-portfolio-icon"
                      onClick={() => handleDownload(design.generatedImage, design.style)}
                      title="Download Render Image"
                    >
                      <Download size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-portfolio-icon btn-del"
                      onClick={() => handleDelete(design.id, design.style)}
                      title="Delete design"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .mydesigns-page {
          padding-top: 32px;
          padding-bottom: 80px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .mydesigns-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          flex-wrap: wrap;
        }
        .mydesigns-badge {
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
        .mydesigns-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 800;
          color: #f4f1ea;
          margin-bottom: 6px;
        }
        .mydesigns-subtitle {
          font-size: 0.88rem;
          color: #94a3b8;
          max-width: 600px;
          line-height: 1.5;
        }
        .btn-new-design {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: 10px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b;
          font-weight: 700;
          font-size: 0.88rem;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(200, 134, 10, 0.35);
        }

        /* Grid */
        .designs-portfolio-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .portfolio-card {
          background: #111a36;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
          transition: transform 0.2s ease, border-color 0.2s ease;
          display: flex;
          flex-direction: column;
        }
        .portfolio-card:hover {
          transform: translateY(-4px);
          border-color: rgba(200, 134, 10, 0.4);
        }
        .portfolio-media {
          position: relative;
          height: 200px;
        }
        .portfolio-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .style-tag-overlay {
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
        .room-type-overlay {
          position: absolute;
          bottom: 12px; right: 12px;
          background: rgba(0, 0, 0, 0.75);
          color: #f4f1ea;
          font-size: 0.72rem;
          padding: 3px 8px;
          border-radius: 6px;
        }
        .original-thumb-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(11, 19, 43, 0.9);
          padding: 8px 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .thumb-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.72rem;
          color: #cbd5e1;
        }
        .thumb-item img {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          object-fit: cover;
        }
        .thumb-arrow {
          color: #e8a910;
          font-size: 0.85rem;
        }
        .portfolio-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .portfolio-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .meta-date {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.74rem;
          color: #94a3b8;
        }
        .meta-budget {
          font-size: 1.1rem;
          font-weight: 800;
          color: #e8a910;
        }
        .portfolio-summary-text {
          font-size: 0.8rem;
          color: #cbd5e1;
          margin-bottom: 18px;
        }
        .portfolio-actions-grid {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: auto;
        }
        .btn-portfolio-main {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 9px 12px;
          border-radius: 8px;
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          border: none;
          color: #0b132b;
          font-size: 0.8rem;
          font-weight: 800;
          cursor: pointer;
        }
        .btn-portfolio-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .btn-portfolio-icon:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #f4f1ea;
        }
        .btn-del:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #f87171;
          border-color: rgba(239, 68, 68, 0.4);
        }
        .empty-portfolio-card {
          text-align: center;
          padding: 80px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        @media (max-width: 1024px) {
          .designs-portfolio-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .designs-portfolio-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageLayout>
  );
}
