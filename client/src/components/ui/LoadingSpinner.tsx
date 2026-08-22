interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export default function LoadingSpinner({ size = 'md', label }: LoadingSpinnerProps) {
  const sizes = { sm: 24, md: 40, lg: 64 };
  const px = sizes[size];
  return (
    <div className="spinner-wrap">
      <svg className="spinner-svg" width={px} height={px} viewBox="0 0 50 50">
        <circle
          className="spinner-bg"
          cx="25" cy="25" r="20"
          fill="none"
          strokeWidth="4"
          stroke="var(--border-subtle)"
        />
        <circle
          className="spinner-arc"
          cx="25" cy="25" r="20"
          fill="none"
          strokeWidth="4"
          stroke="url(#gold-grad)"
          strokeLinecap="round"
          strokeDasharray="80 125"
        />
        <defs>
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gold-300)" />
            <stop offset="100%" stopColor="var(--gold-500)" />
          </linearGradient>
        </defs>
      </svg>
      {label && <p className="spinner-label">{label}</p>}
      <style>{`
        .spinner-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .spinner-svg { animation: spin 1s linear infinite; }
        .spinner-label {
          font-size: var(--text-sm);
          color: var(--text-muted);
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
