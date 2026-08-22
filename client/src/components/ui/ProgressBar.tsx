interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showValue?: boolean;
  color?: 'gold' | 'green' | 'blue' | 'red';
  height?: number;
  animate?: boolean;
}

export default function ProgressBar({
  value,
  label,
  showValue = true,
  color = 'gold',
  height = 8,
  animate = true,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, value));
  const gradients: Record<string, string> = {
    gold: 'linear-gradient(90deg, var(--gold-500), var(--gold-300))',
    green: 'linear-gradient(90deg, #4a7c5a, #6b8f71)',
    blue: 'linear-gradient(90deg, #2563eb, #60a5fa)',
    red: 'linear-gradient(90deg, #b91c1c, #ef4444)',
  };
  return (
    <div className="progress-wrap">
      {(label || showValue) && (
        <div className="progress-header">
          {label && <span className="progress-label">{label}</span>}
          {showValue && <span className="progress-value">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className="progress-track" style={{ height }}>
        <div
          className={`progress-fill ${animate ? 'progress-animate' : ''}`}
          style={{ width: `${pct}%`, background: gradients[color] }}
        />
      </div>
      <style>{`
        .progress-wrap { width: 100%; }
        .progress-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }
        .progress-label { font-size: var(--text-sm); color: var(--text-secondary); }
        .progress-value { font-size: var(--text-sm); font-weight: 600; color: var(--gold-300); }
        .progress-track {
          width: 100%;
          background: var(--bg-elevated);
          border-radius: var(--radius-full);
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .progress-animate { animation: shimmer 2s infinite; }
      `}</style>
    </div>
  );
}
