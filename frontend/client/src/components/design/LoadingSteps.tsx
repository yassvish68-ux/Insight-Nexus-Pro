import { Check, Loader2, Sparkles, Wand2 } from 'lucide-react';

interface LoadingStepsProps {
  currentStep: number;
  currentLabel: string;
}

const steps = [
  'Analyzing room architecture & light sources...',
  'Understanding structural clearances & dimensions...',
  'Applying selected interior design style...',
  'Placing selected furniture & decor assets...',
  'Optimizing circulation pathways & shadows...',
  'Synthesizing photorealistic final visualization...',
];

export default function LoadingSteps({ currentStep }: LoadingStepsProps) {
  const progressPct = Math.min(100, Math.round((currentStep / steps.length) * 100));

  return (
    <div className="loading-modal-card">
      <div className="loading-sparkle-halo">
        <div className="sparkle-icon-pulse">
          <Wand2 size={36} className="text-gold animate-bounce" />
        </div>
      </div>

      <h2 className="loading-heading">
        AI is Designing Your Room
      </h2>
      <p className="loading-subheading">
        Please hold on while our generative interior intelligence transforms your room into an inspiring space.
      </p>

      {/* Progress track */}
      <div className="loading-progress-track">
        <div
          className="loading-progress-fill"
          style={{ width: `${progressPct}%` }}
        />
      </div>
      <div className="progress-percentage-label">
        <span>{progressPct}% Complete</span>
        <span className="step-count">Step {currentStep} of {steps.length}</span>
      </div>

      {/* Step checklist */}
      <div className="steps-checklist">
        {steps.map((label, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <div
              key={label}
              className={`step-row ${isDone ? 'step-done' : ''} ${isCurrent ? 'step-current' : ''}`}
            >
              <div className="step-indicator">
                {isDone ? (
                  <Check size={14} className="check-icon" />
                ) : isCurrent ? (
                  <Loader2 size={14} className="animate-spin text-gold" />
                ) : (
                  <span>{stepNum}</span>
                )}
              </div>
              <span className="step-label-text">{label}</span>
            </div>
          );
        })}
      </div>

      <div className="loading-footer-tip">
        <Sparkles size={14} />
        <span>Matching catalog items against real-time retailer pricing from Amazon, Pepperfry & IKEA</span>
      </div>

      <style>{`
        .loading-modal-card {
          background: #0f172a;
          border: 1px solid rgba(200, 134, 10, 0.35);
          border-radius: 20px;
          padding: 36px 32px;
          max-width: 540px;
          width: 100%;
          text-align: center;
          box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 40px rgba(200, 134, 10, 0.15);
          animation: modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .loading-sparkle-halo {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }
        .sparkle-icon-pulse {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: rgba(200, 134, 10, 0.15);
          border: 1px solid rgba(200, 134, 10, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e8a910;
          box-shadow: 0 0 30px rgba(200, 134, 10, 0.3);
        }
        .loading-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.6rem;
          color: #f4f1ea;
          margin-bottom: 8px;
        }
        .loading-subheading {
          font-size: 0.86rem;
          color: #94a3b8;
          line-height: 1.5;
          margin-bottom: 24px;
        }
        .loading-progress-track {
          height: 8px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
          position: relative;
        }
        .loading-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #c8860a 0%, #e8a910 50%, #fbd561 100%);
          border-radius: 999px;
          transition: width 0.4s ease;
          box-shadow: 0 0 14px rgba(232, 169, 16, 0.6);
        }
        .progress-percentage-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.76rem;
          font-weight: 700;
          color: #e8a910;
          margin-top: 8px;
          margin-bottom: 24px;
        }
        .step-count {
          color: #94a3b8;
          font-weight: 500;
        }
        .steps-checklist {
          display: flex;
          flex-direction: column;
          gap: 10px;
          text-align: left;
          background: rgba(11, 19, 43, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 16px 18px;
          margin-bottom: 22px;
        }
        .step-row {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.83rem;
          color: #64748b;
          transition: all 0.2s ease;
        }
        .step-done {
          color: #cbd5e1;
        }
        .step-current {
          color: #e8a910;
          font-weight: 600;
        }
        .step-indicator {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.72rem;
          font-weight: 700;
          flex-shrink: 0;
        }
        .step-done .step-indicator {
          background: rgba(107, 143, 113, 0.25);
          color: #86c894;
          border: 1px solid #86c894;
        }
        .step-current .step-indicator {
          background: rgba(200, 134, 10, 0.2);
          border: 1px solid #e8a910;
        }
        .loading-footer-tip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.74rem;
          color: #94a3b8;
          background: rgba(255, 255, 255, 0.04);
          padding: 8px 14px;
          border-radius: 8px;
        }
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
