import { useState, useRef, useEffect, useCallback } from 'react';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, Download, Sparkles, Image as ImageIcon } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Original Room',
  afterLabel = 'AI Redesigned Room',
  aspectRatio = '16/10',
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handleMouseDown = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches[0]) handleMove(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
    }
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isDragging, handleMove]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = afterImage;
    link.download = `insights-nexsus-redesign-${Date.now()}.jpg`;
    link.target = '_blank';
    link.click();
  };

  return (
    <div className={`slider-wrapper ${isFullscreen ? 'slider-fullscreen' : ''}`}>
      {/* Top action toolbar */}
      <div className="slider-toolbar">
        <div className="slider-status-pill">
          <Sparkles size={14} className="text-gold" />
          <span>Interactive Before / After Comparison</span>
        </div>
        <div className="slider-controls">
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => setZoom(z => Math.max(1, z - 0.25))}
            disabled={zoom <= 1}
            title="Zoom Out"
          >
            <ZoomOut size={15} />
          </button>
          <span className="zoom-pct">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => setZoom(z => Math.min(2.5, z + 0.25))}
            disabled={zoom >= 2.5}
            title="Zoom In"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
          <button
            type="button"
            className="ctrl-btn download-btn"
            onClick={handleDownload}
            title="Download AI Design Image"
          >
            <Download size={15} />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Main interactive comparison canvas */}
      <div
        ref={containerRef}
        className="slider-canvas"
        style={{ aspectRatio }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        {/* Background Image (After - AI Generated) */}
        <div
          className="image-layer after-layer"
          style={{ transform: `scale(${zoom})` }}
        >
          <img src={afterImage} alt="AI Generated Room" />
          <div className="layer-label label-after">
            <Sparkles size={13} />
            <span>{afterLabel}</span>
          </div>
        </div>

        {/* Foreground Image (Before - Original Room) with Clip Path */}
        <div
          className="image-layer before-layer"
          style={{
            clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
            transform: `scale(${zoom})`,
          }}
        >
          <img src={beforeImage} alt="Original Room" />
          <div className="layer-label label-before">
            <ImageIcon size={13} />
            <span>{beforeLabel}</span>
          </div>
        </div>

        {/* Draggable Divider Handle */}
        <div
          className="slider-handle-line"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="slider-handle-button">
            <div className="handle-arrows">
              <span>◀</span>
              <span>▶</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .slider-wrapper {
          background: #111a36;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.6);
        }
        .slider-fullscreen {
          position: fixed;
          inset: 16px;
          z-index: 1200;
          display: flex;
          flex-direction: column;
          box-shadow: 0 0 0 100vmax rgba(0, 0, 0, 0.85);
        }
        .slider-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 18px;
          background: rgba(11, 19, 43, 0.85);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          gap: 12px;
          flex-wrap: wrap;
        }
        .slider-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.82rem;
          color: #f4f1ea;
          font-weight: 600;
        }
        .slider-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ctrl-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 7px;
          color: #94a3b8;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .ctrl-btn:hover:not(:disabled) {
          color: #f4f1ea;
          border-color: rgba(200, 134, 10, 0.4);
          background: rgba(200, 134, 10, 0.12);
        }
        .ctrl-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .download-btn {
          background: linear-gradient(135deg, #c8860a 0%, #e8a910 100%);
          color: #0b132b !important;
          border: none;
          font-weight: 700;
        }
        .zoom-pct {
          font-size: 0.76rem;
          color: #94a3b8;
          min-width: 38px;
          text-align: center;
        }
        .slider-canvas {
          position: relative;
          width: 100%;
          overflow: hidden;
          cursor: ew-resize;
          user-select: none;
          background: #070d1e;
        }
        .image-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          transition: transform 0.18s ease;
          transform-origin: center center;
        }
        .image-layer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          pointer-events: none;
        }
        .layer-label {
          position: absolute;
          bottom: 18px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 700;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          pointer-events: none;
          box-shadow: 0 4px 16px rgba(0,0,0,0.4);
        }
        .label-before {
          left: 18px;
          background: rgba(11, 19, 43, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #f4f1ea;
        }
        .label-after {
          right: 18px;
          background: rgba(200, 134, 10, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #0b132b;
        }
        .slider-handle-line {
          position: absolute;
          top: 0; bottom: 0;
          width: 2px;
          background: #ffffff;
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
          transform: translateX(-50%);
          pointer-events: none;
          z-index: 20;
        }
        .slider-handle-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid #e8a910;
        }
        .handle-arrows {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.65rem;
          color: #0b132b;
          font-weight: 800;
        }
      `}</style>
    </div>
  );
}
