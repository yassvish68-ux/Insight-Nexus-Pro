interface BadgeProps {
  label: string;
  variant?: 'gold' | 'default' | 'success' | 'info' | 'warning';
  size?: 'sm' | 'md';
}

export default function Badge({ label, variant = 'default', size = 'sm' }: BadgeProps) {
  return (
    <>
      <span className={`badge badge-${variant} badge-${size}`}>{label}</span>
      <style>{`
        .badge {
          display: inline-flex;
          align-items: center;
          border-radius: var(--radius-full);
          font-weight: 600;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          line-height: 1;
        }
        .badge-sm { padding: 4px 10px; font-size: 10px; }
        .badge-md { padding: 6px 14px; font-size: 12px; }

        .badge-default {
          background: var(--bg-elevated);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
        }
        .badge-gold {
          background: rgba(232, 169, 16, 0.15);
          color: var(--gold-300);
          border: 1px solid var(--border-gold);
        }
        .badge-success {
          background: rgba(107, 143, 113, 0.15);
          color: #6b8f71;
          border: 1px solid rgba(107, 143, 113, 0.3);
        }
        .badge-info {
          background: rgba(96, 165, 250, 0.12);
          color: #60a5fa;
          border: 1px solid rgba(96, 165, 250, 0.25);
        }
        .badge-warning {
          background: rgba(245, 158, 11, 0.12);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.25);
        }
      `}</style>
    </>
  );
}
