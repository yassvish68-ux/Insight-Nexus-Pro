import type { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  id?: string;
  style?: CSSProperties;
}

export default function Card({
  children,
  className = '',
  glass = true,
  hover = false,
  onClick,
  padding = 'md',
  id,
  style,
}: CardProps) {
  return (
    <>
      <div
        id={id}
        style={style}
        className={`card ${glass ? 'card-glass' : 'card-solid'} card-pad-${padding} ${hover ? 'card-hover' : ''} ${onClick ? 'card-clickable' : ''} ${className}`}
        onClick={onClick}
      >
        {children}
      </div>
      <style>{`
        .card {
          border-radius: var(--radius-xl);
          position: relative;
          transition: transform var(--transition-base), box-shadow var(--transition-base), border-color var(--transition-base);
        }
        .card-glass {
          background: var(--glass-bg);
          backdrop-filter: var(--glass-blur);
          -webkit-backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow-md);
        }
        .card-solid {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-sm);
        }
        .card-pad-none { padding: 0; }
        .card-pad-sm { padding: 16px; }
        .card-pad-md { padding: 24px; }
        .card-pad-lg { padding: 32px; }
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-xl);
          border-color: var(--border-gold);
        }
        .card-clickable { cursor: pointer; }
      `}</style>
    </>
  );
}
