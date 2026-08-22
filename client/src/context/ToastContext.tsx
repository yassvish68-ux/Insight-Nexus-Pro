import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  toasts: Toast[];
  showToast: (message: string, type?: ToastType) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextType>({
  toasts: [],
  showToast: () => {},
  dismiss: () => {},
});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, showToast, dismiss }}>
      {children}
      <ToastContainer toasts={toasts} dismiss={dismiss} />
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: string) => void }) {
  if (toasts.length === 0) return null;
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`} onClick={() => dismiss(t.id)}>
          <span className="toast-icon">
            {t.type === 'success' && '✓'}
            {t.type === 'error' && '✕'}
            {t.type === 'info' && 'ℹ'}
            {t.type === 'warning' && '⚠'}
          </span>
          <span className="toast-msg">{t.message}</span>
        </div>
      ))}
      <style>{`
        .toast-container {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 10px;
          pointer-events: none;
        }
        .toast {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 500;
          font-family: var(--font-body);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          pointer-events: all;
          cursor: pointer;
          animation: slideInToast 0.3s ease;
          max-width: 340px;
          border: 1px solid transparent;
        }
        @keyframes slideInToast {
          from { opacity: 0; transform: translateX(60px) scale(0.95); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        .toast-success {
          background: rgba(107,143,113,0.15);
          border-color: rgba(107,143,113,0.4);
          color: #a5d6a7;
        }
        .toast-error {
          background: rgba(239,68,68,0.15);
          border-color: rgba(239,68,68,0.35);
          color: #f87171;
        }
        .toast-info {
          background: rgba(96,165,250,0.12);
          border-color: rgba(96,165,250,0.3);
          color: #93c5fd;
        }
        .toast-warning {
          background: rgba(232,169,16,0.12);
          border-color: rgba(232,169,16,0.3);
          color: var(--gold-300);
        }
        .toast-icon {
          font-size: 16px;
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
}

export const useToast = () => useContext(ToastContext);
