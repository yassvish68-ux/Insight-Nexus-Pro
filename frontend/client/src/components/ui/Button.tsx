import type { ReactNode, MouseEvent } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'gold' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  id?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  type = 'button',
  className = '',
  id,
}: ButtonProps) {
  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`btn btn-${variant} btn-${size}${fullWidth ? ' btn-full' : ''} ${className}`}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {loading ? (
        <span className="btn-loading">
          <span className="btn-spinner" />
          <span style={{ opacity: 0 }}>{children}</span>
        </span>
      ) : children}
      <style>{`
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: 500;
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
          cursor: pointer;
          border: none;
          font-family: var(--font-body);
          letter-spacing: 0.01em;
          white-space: nowrap;
        }
        .btn:disabled { opacity: 0.5; cursor: not-allowed; }

        /* Sizes */
        .btn-sm { padding: 8px 16px; font-size: var(--text-sm); }
        .btn-md { padding: 12px 24px; font-size: var(--text-base); }
        .btn-lg { padding: 16px 32px; font-size: var(--text-lg); }
        .btn-full { width: 100%; }

        /* Variants */
        .btn-primary {
          background: var(--bg-elevated);
          color: var(--text-primary);
          border: 1px solid var(--border-medium);
        }
        .btn-primary:not(:disabled):hover {
          background: var(--bg-tertiary);
          border-color: var(--gold-400);
          transform: translateY(-1px);
          box-shadow: var(--shadow-md);
        }

        .btn-gold {
          background: var(--gradient-gold);
          color: #1a1000;
          font-weight: 600;
          border: none;
        }
        .btn-gold:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-gold);
          filter: brightness(1.1);
        }
        .btn-gold:not(:disabled):active { transform: translateY(0); }

        .btn-secondary {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--border-medium);
        }
        .btn-secondary:not(:disabled):hover {
          border-color: var(--gold-400);
          color: var(--gold-300);
          transform: translateY(-1px);
        }

        .btn-ghost {
          background: transparent;
          color: var(--text-secondary);
          border: none;
          padding-left: 8px;
          padding-right: 8px;
        }
        .btn-ghost:not(:disabled):hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .btn-danger {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }
        .btn-danger:not(:disabled):hover {
          background: rgba(239, 68, 68, 0.25);
          transform: translateY(-1px);
        }

        /* Loading */
        .btn-loading {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .btn-spinner {
          position: absolute;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: currentColor;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </button>
  );
}
