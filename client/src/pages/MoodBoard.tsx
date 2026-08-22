import { useState, useRef, useCallback } from 'react';
import { Plus, X, Trash2, Sparkles, Palette, GripVertical, Download, Share2 } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { furnitureData } from '../data/furniture';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const colorSwatches = [
  '#F5F0EB', '#E8DDD0', '#D4C5B0', '#C4B9A8',
  '#1A1D28', '#2C3060', '#4A5240', '#3D3530',
  '#C8860A', '#6B8F71', '#C9848F', '#60A5FA',
  '#A78BFA', '#F472B6', '#34D399', '#FBBF24',
];

const templates = [
  { name: 'Modern Living Room', color: '#c8860a', items: ['f001', 'f002', 'f007'] },
  { name: 'Scandinavian Bedroom', color: '#6b8f71', items: ['f006', 'f003', 'f010'] },
  { name: 'Boho Study', color: '#c9848f', items: ['f004', 'f003', 'f009'] },
];

interface BoardItem {
  id: string;
  type: 'furniture' | 'color';
  furnitureId?: string;
  color?: string;
  x: number;
  y: number;
}

export default function MoodBoard() {
  const { wishlist } = useApp();
  const { showToast } = useToast();
  const [boardItems, setBoardItems] = useState<BoardItem[]>([]);
  const [boardName, setBoardName] = useState('My Mood Board');
  const [editingName, setEditingName] = useState(false);
  const [saved, setSaved] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number } | null>(null);

  const allFurniture = [...wishlist, ...furnitureData.slice(0, 8)].filter(
    (item, i, arr) => arr.findIndex(x => x.id === item.id) === i
  );

  function addFurniture(id: string) {
    const offset = boardItems.length;
    setBoardItems(prev => [...prev, {
      id: `item-${Date.now()}`,
      type: 'furniture',
      furnitureId: id,
      x: 30 + (offset % 3) * 220,
      y: 30 + Math.floor(offset / 3) * 200,
    }]);
    showToast('Furniture added to board', 'success');
  }

  function addColor(color: string) {
    const offset = boardItems.length;
    setBoardItems(prev => [...prev, {
      id: `color-${Date.now()}`,
      type: 'color',
      color,
      x: 60 + (offset % 6) * 120,
      y: 60 + Math.floor(offset / 6) * 120,
    }]);
    showToast('Color swatch added', 'info');
  }

  function removeItem(id: string) {
    setBoardItems(prev => prev.filter(i => i.id !== id));
  }

  function handleSave() {
    setSaved(true);
    showToast(`"${boardName}" saved successfully!`, 'success');
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClear() {
    setBoardItems([]);
    showToast('Board cleared', 'info');
  }

  function handleShare() {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    showToast('Board link copied to clipboard!', 'info');
  }

  function loadTemplate(tpl: typeof templates[0]) {
    const items: BoardItem[] = tpl.items.map((fid, i) => ({
      id: `t-${Date.now()}-${i}`,
      type: 'furniture' as const,
      furnitureId: fid,
      x: 30 + i * 230,
      y: 50,
    }));
    setBoardItems(items);
    showToast(`"${tpl.name}" template loaded!`, 'success');
  }

  /* ── Drag-and-drop ── */
  const onMouseDown = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const item = boardItems.find(i => i.id === id);
    if (!item) return;
    dragState.current = { id, startX: e.clientX, startY: e.clientY, origX: item.x, origY: item.y };

    const onMove = (ev: MouseEvent) => {
      if (!dragState.current) return;
      const dx = ev.clientX - dragState.current.startX;
      const dy = ev.clientY - dragState.current.startY;
      setBoardItems(prev => prev.map(it =>
        it.id === dragState.current!.id
          ? { ...it, x: Math.max(0, dragState.current!.origX + dx), y: Math.max(0, dragState.current!.origY + dy) }
          : it
      ));
    };

    const onUp = () => {
      dragState.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [boardItems]);

  /* ── Touch drag ── */
  const onTouchStart = useCallback((e: React.TouchEvent, id: string) => {
    const touch = e.touches[0];
    const item = boardItems.find(i => i.id === id);
    if (!item) return;
    dragState.current = { id, startX: touch.clientX, startY: touch.clientY, origX: item.x, origY: item.y };

    const onMove = (ev: TouchEvent) => {
      if (!dragState.current) return;
      const t = ev.touches[0];
      const dx = t.clientX - dragState.current.startX;
      const dy = t.clientY - dragState.current.startY;
      setBoardItems(prev => prev.map(it =>
        it.id === dragState.current!.id
          ? { ...it, x: Math.max(0, dragState.current!.origX + dx), y: Math.max(0, dragState.current!.origY + dy) }
          : it
      ));
    };

    const onEnd = () => {
      dragState.current = null;
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };

    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
  }, [boardItems]);

  const totalCost = boardItems
    .filter(i => i.type === 'furniture')
    .reduce((sum, i) => {
      const f = furnitureData.find(f => f.id === i.furnitureId) || wishlist.find(f => f.id === i.furnitureId);
      return sum + (f?.price || 0);
    }, 0);

  return (
    <PageLayout>
      <div className="moodboard-page">
        <div className="container">
          {/* Header */}
          <div className="mb-header">
            <div>
              <p className="section-label"><Palette size={13} /> Mood Board Builder</p>
              {editingName ? (
                <input
                  className="mb-name-input"
                  value={boardName}
                  onChange={e => setBoardName(e.target.value)}
                  onBlur={() => setEditingName(false)}
                  onKeyDown={e => e.key === 'Enter' && setEditingName(false)}
                  autoFocus
                  id="moodboard-name-input"
                />
              ) : (
                <h1 className="mb-name" onClick={() => setEditingName(true)} title="Click to rename">{boardName} ✏️</h1>
              )}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="mb-btn-share" onClick={handleShare} id="moodboard-share">
                <Share2 size={14} /> Share
              </button>
              <button className="mb-btn-share" onClick={() => showToast('Export as PNG coming soon!', 'info')} id="moodboard-export">
                <Download size={14} /> Export
              </button>
              <button className="mb-btn-save" onClick={handleSave} id="moodboard-save">
                {saved ? '✓ Saved!' : 'Save Board'}
              </button>
              <button className="mb-btn-clear" onClick={handleClear} id="moodboard-clear" disabled={boardItems.length === 0}>
                <Trash2 size={14} /> Clear
              </button>
            </div>
          </div>

          <div className="mb-layout">
            {/* Sidebar */}
            <div className="mb-sidebar">
              {/* Templates */}
              <Card padding="md">
                <h5 className="mb-sidebar-title"><Sparkles size={14} /> Templates</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {templates.map(t => (
                    <button
                      key={t.name}
                      className="mb-template-btn"
                      onClick={() => loadTemplate(t)}
                      id={`template-${t.name.toLowerCase().replace(/ /g, '-')}`}
                    >
                      <span className="mb-template-dot" style={{ background: t.color }} />
                      {t.name}
                    </button>
                  ))}
                </div>
              </Card>

              {/* Color Swatches */}
              <Card padding="md">
                <h5 className="mb-sidebar-title">Color Palette</h5>
                <div className="mb-swatches">
                  {colorSwatches.map(c => (
                    <button
                      key={c}
                      className="mb-swatch-btn"
                      style={{ background: c }}
                      onClick={() => addColor(c)}
                      title={c}
                      id={`swatch-${c.replace('#', '')}`}
                    />
                  ))}
                </div>
              </Card>

              {/* Furniture List */}
              <Card padding="md">
                <h5 className="mb-sidebar-title"><Palette size={14} /> Add Furniture</h5>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>
                  Click to add. Drag items on the canvas to position them.
                </p>
                <div className="mb-furniture-list">
                  {allFurniture.map(item => (
                    <button
                      key={item.id}
                      className="mb-furniture-item"
                      onClick={() => addFurniture(item.id)}
                      id={`add-furniture-${item.id}`}
                    >
                      <img src={item.imageUrl} alt={item.name} className="mb-furniture-thumb" />
                      <div className="mb-furniture-info">
                        <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>{item.name}</p>
                        <p style={{ fontSize: 10, color: 'var(--gold-300)' }}>${item.price.toLocaleString()}</p>
                      </div>
                      <Plus size={14} style={{ color: 'var(--gold-400)', flexShrink: 0 }} />
                    </button>
                  ))}
                </div>
              </Card>
            </div>

            {/* Canvas */}
            <div className="mb-canvas-wrap">
              <div className="mb-canvas" ref={canvasRef} id="moodboard-canvas">
                {boardItems.length === 0 && (
                  <div className="mb-canvas-empty">
                    <GripVertical size={40} style={{ color: 'var(--text-muted)', marginBottom: 12 }} />
                    <h3>Your board is empty</h3>
                    <p>Add furniture pieces or color swatches from the sidebar.<br />Drag items to reposition them.</p>
                  </div>
                )}

                {boardItems.map(item => {
                  const furniture = item.type === 'furniture'
                    ? (furnitureData.find(f => f.id === item.furnitureId) || wishlist.find(f => f.id === item.furnitureId))
                    : null;

                  return (
                    <div
                      key={item.id}
                      className="mb-board-item"
                      style={{ left: item.x, top: item.y, userSelect: 'none' }}
                      id={`board-item-${item.id}`}
                      onMouseDown={e => onMouseDown(e, item.id)}
                      onTouchStart={e => onTouchStart(e, item.id)}
                    >
                      {/* Drag handle indicator */}
                      <div className="mb-drag-handle"><GripVertical size={12} /></div>

                      {item.type === 'furniture' && furniture && (
                        <div className="mb-board-furniture">
                          <img src={furniture.imageUrl} alt={furniture.name} className="mb-board-img" draggable={false} />
                          <div className="mb-board-label">
                            <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-primary)', flex: 1, lineHeight: 1.2 }}>{furniture.name}</p>
                            <Badge label={`$${furniture.price.toLocaleString()}`} variant="gold" size="sm" />
                          </div>
                        </div>
                      )}
                      {item.type === 'color' && (
                        <div className="mb-board-color" style={{ background: item.color }}>
                          <span className="mb-board-color-label">{item.color}</span>
                        </div>
                      )}

                      <button
                        className="mb-remove-btn"
                        onMouseDown={e => e.stopPropagation()}
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Footer stats */}
              <div className="mb-canvas-footer">
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  {boardItems.length} item{boardItems.length !== 1 ? 's' : ''} on board
                </span>
                {totalCost > 0 && (
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gold-300)', fontWeight: 700 }}>
                    Estimated total: ${totalCost.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .moodboard-page { padding: 40px 0 80px; }
        .mb-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 32px; gap: 16px; flex-wrap: wrap; }
        .mb-name { font-size: clamp(1.8rem, 3vw, 2.5rem); cursor: pointer; transition: color 0.2s; }
        .mb-name:hover { color: var(--gold-300); }
        .mb-name-input {
          font-size: clamp(1.8rem, 3vw, 2.5rem); font-family: var(--font-display);
          background: transparent; border: none; border-bottom: 2px solid var(--gold-400);
          color: var(--text-primary); width: 100%; max-width: 600px; padding: 4px 0;
        }
        .mb-btn-save {
          background: var(--gradient-gold); color: #1a1000; font-weight: 700;
          padding: 10px 22px; border-radius: var(--radius-md); border: none;
          cursor: pointer; font-size: var(--text-sm); transition: all var(--transition-fast);
        }
        .mb-btn-save:hover { transform: translateY(-1px); box-shadow: var(--shadow-gold); }
        .mb-btn-share {
          display: flex; align-items: center; gap: 6px;
          background: var(--bg-tertiary); border: 1px solid var(--border-medium);
          color: var(--text-secondary); padding: 10px 16px;
          border-radius: var(--radius-md); cursor: pointer; font-size: var(--text-sm);
          transition: all var(--transition-fast);
        }
        .mb-btn-share:hover { border-color: var(--gold-400); color: var(--gold-300); }
        .mb-btn-clear {
          display: flex; align-items: center; gap: 6px;
          background: var(--bg-tertiary); border: 1px solid var(--border-medium);
          color: var(--text-secondary); padding: 10px 16px;
          border-radius: var(--radius-md); cursor: pointer; font-size: var(--text-sm);
          transition: all var(--transition-fast);
        }
        .mb-btn-clear:hover:not(:disabled) { border-color: #ef4444; color: #ef4444; }
        .mb-btn-clear:disabled { opacity: 0.4; cursor: not-allowed; }
        .mb-layout { display: grid; grid-template-columns: 280px 1fr; gap: 24px; align-items: start; }
        .mb-sidebar { display: flex; flex-direction: column; gap: 16px; }
        .mb-sidebar-title { display: flex; align-items: center; gap: 8px; font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-bottom: 14px; font-family: var(--font-body); }
        .mb-template-btn {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 14px; border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle); background: var(--bg-tertiary);
          color: var(--text-secondary); font-size: var(--text-sm); font-weight: 600;
          cursor: pointer; transition: all var(--transition-fast); text-align: left; width: 100%;
        }
        .mb-template-btn:hover { border-color: var(--gold-400); color: var(--gold-300); background: rgba(232,169,16,0.06); }
        .mb-template-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .mb-swatches { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }
        .mb-swatch-btn {
          width: 28px; height: 28px; border-radius: var(--radius-sm);
          border: 2px solid transparent; cursor: pointer;
          transition: all var(--transition-fast);
        }
        .mb-swatch-btn:hover { transform: scale(1.25); border-color: rgba(255,255,255,0.4); box-shadow: var(--shadow-md); }
        .mb-furniture-list { display: flex; flex-direction: column; gap: 8px; max-height: 300px; overflow-y: auto; }
        .mb-furniture-item {
          display: flex; align-items: center; gap: 10px;
          padding: 8px; border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle); background: var(--bg-tertiary);
          cursor: pointer; transition: all var(--transition-fast); text-align: left;
        }
        .mb-furniture-item:hover { border-color: var(--gold-400); background: rgba(232,169,16,0.05); }
        .mb-furniture-thumb { width: 40px; height: 40px; border-radius: var(--radius-sm); object-fit: cover; flex-shrink: 0; }
        .mb-furniture-info { flex: 1; min-width: 0; }
        .mb-canvas-wrap {
          background: var(--glass-bg); backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border); border-radius: var(--radius-2xl);
          overflow: hidden;
        }
        .mb-canvas {
          position: relative; min-height: 580px; overflow: hidden;
          background-image: radial-gradient(circle, var(--border-subtle) 1px, transparent 1px);
          background-size: 28px 28px;
          cursor: default;
        }
        .mb-canvas-empty {
          position: absolute; inset: 0;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center; padding: 48px; gap: 12px;
        }
        .mb-canvas-empty h3 { color: var(--text-muted); font-size: var(--text-xl); }
        .mb-canvas-empty p { color: var(--text-muted); font-size: var(--text-sm); max-width: 320px; line-height: 1.6; }
        .mb-board-item {
          position: absolute;
          background: var(--bg-secondary); border: 2px solid var(--border-medium);
          border-radius: var(--radius-xl); overflow: hidden;
          box-shadow: var(--shadow-lg);
          cursor: grab;
          transition: box-shadow var(--transition-fast), border-color var(--transition-fast);
        }
        .mb-board-item:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.35); border-color: var(--border-gold); }
        .mb-board-item:active { cursor: grabbing; box-shadow: 0 20px 60px rgba(0,0,0,0.45); }
        .mb-drag-handle {
          position: absolute; top: 6px; left: 6px; z-index: 2;
          color: rgba(255,255,255,0.5); background: rgba(0,0,0,0.3);
          border-radius: var(--radius-sm); padding: 3px;
          opacity: 0; transition: opacity var(--transition-fast);
          pointer-events: none;
        }
        .mb-board-item:hover .mb-drag-handle { opacity: 1; }
        .mb-board-furniture { width: 200px; }
        .mb-board-img { width: 100%; height: 150px; object-fit: cover; display: block; pointer-events: none; }
        .mb-board-label { padding: 10px 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .mb-board-color {
          width: 110px; height: 110px;
          display: flex; align-items: flex-end; padding: 8px;
          border-radius: calc(var(--radius-xl) - 2px);
        }
        .mb-board-color-label {
          font-size: 9px; font-weight: 700; letter-spacing: 0.05em;
          background: rgba(0,0,0,0.45); color: white;
          padding: 3px 7px; border-radius: var(--radius-full);
        }
        .mb-remove-btn {
          position: absolute; top: 7px; right: 7px;
          width: 22px; height: 22px; border-radius: 50%;
          background: rgba(0,0,0,0.65); color: white;
          border: none; display: flex; align-items: center; justify-content: center;
          cursor: pointer; opacity: 0; transition: opacity var(--transition-fast), background var(--transition-fast);
          z-index: 3;
        }
        .mb-remove-btn:hover { background: #ef4444; }
        .mb-board-item:hover .mb-remove-btn { opacity: 1; }
        .mb-canvas-footer {
          display: flex; justify-content: space-between; align-items: center;
          padding: 14px 20px; border-top: 1px solid var(--border-subtle);
        }
        @media (max-width: 900px) { .mb-layout { grid-template-columns: 1fr; } }
      `}</style>
    </PageLayout>
  );
}
