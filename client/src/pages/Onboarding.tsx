import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { quizQuestions, calculateStyle } from '../data/quiz';
import { designStyles } from '../data/styles';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/ui/ProgressBar';

export default function Onboarding() {
  const [step, setStep] = useState(0); // 0-4 = questions, 5 = result
  const [answers, setAnswers] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState('');
  const { setStyleProfile, setHasCompletedOnboarding } = useApp();
  const navigate = useNavigate();

  const question = quizQuestions[step];
  const progress = ((step) / quizQuestions.length) * 100;

  function handleSelect(value: string) {
    setSelected(value);
  }

  function handleNext() {
    if (!selected) return;
    const newAnswers = [...answers, selected];

    if (step < quizQuestions.length - 1) {
      setAnswers(newAnswers);
      setSelected(null);
      setStep(s => s + 1);
    } else {
      const style = calculateStyle(newAnswers);
      setResult(style);
      setStyleProfile(style);
      setHasCompletedOnboarding(true);
      setStep(quizQuestions.length);
    }
  }

  function handleBack() {
    if (step > 0) {
      setStep(s => s - 1);
      setAnswers(a => a.slice(0, -1));
      setSelected(answers[step - 1] || null);
    }
  }

  const resultStyle = designStyles.find(s => s.name === result) || designStyles[0];
  const isResult = step === quizQuestions.length;

  return (
    <div className="onboarding-page">
      <div className="ob-bg">
        <div className="ob-orb ob-orb-1" />
        <div className="ob-orb ob-orb-2" />
      </div>

      {/* Header */}
      <header className="ob-header">
        <div className="ob-logo">
          <Sparkles size={18} style={{ color: 'var(--gold-300)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-xl)', color: 'var(--text-primary)' }}>
            Insight <span className="gradient-text">Nexus</span>
          </span>
        </div>
        {!isResult && (
          <div className="ob-progress-wrap">
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: 6, display: 'block' }}>
              Question {step + 1} of {quizQuestions.length}
            </span>
            <ProgressBar value={progress} showValue={false} height={6} />
          </div>
        )}
      </header>

      <main className="ob-main">
        {!isResult ? (
          <div className="ob-question-wrap">
            <div className="ob-question-header">
              <h1 className="ob-question">{question.question}</h1>
              <p className="ob-subtitle">{question.subtitle}</p>
            </div>

            <div className="ob-options">
              {question.options.map(opt => (
                <button
                  key={opt.id}
                  id={`quiz-opt-${opt.id}`}
                  className={`ob-option ${selected === opt.value ? 'ob-option-selected' : ''}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <div className="ob-option-img-wrap">
                    <img src={opt.imageUrl} alt={opt.label} className="ob-option-img" />
                    {selected === opt.value && (
                      <div className="ob-check">
                        <CheckCircle2 size={24} />
                      </div>
                    )}
                  </div>
                  <span className="ob-option-label">{opt.label}</span>
                </button>
              ))}
            </div>

            <div className="ob-actions">
              {step > 0 && (
                <button className="ob-btn-back" onClick={handleBack} id="quiz-back-btn">
                  <ArrowLeft size={16} /> Back
                </button>
              )}
              <button
                className={`ob-btn-next ${selected ? '' : 'ob-btn-disabled'}`}
                onClick={handleNext}
                disabled={!selected}
                id="quiz-next-btn"
              >
                {step === quizQuestions.length - 1 ? 'See My Style' : 'Next'}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* Result */
          <div className="ob-result">
            <div className="ob-result-badge">
              <Sparkles size={14} /> Your Style
            </div>
            <h1 className="ob-result-title">
              You are a <span className="gradient-text">{result}</span>
            </h1>
            <p className="ob-result-desc">{resultStyle.description}</p>

            <div className="ob-result-img-wrap">
              <img src={resultStyle.imageUrl} alt={result} className="ob-result-img" />
              <div className="ob-result-overlay">
                <div className="ob-result-traits">
                  {resultStyle.traits.map(t => (
                    <span key={t} className="ob-trait">
                      <CheckCircle2 size={13} /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="ob-result-colors">
              {resultStyle.colors.map(c => (
                <div key={c} className="ob-color-swatch" style={{ background: c }} title={c} />
              ))}
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginLeft: 8 }}>Your palette</span>
            </div>

            <div className="ob-result-actions">
              <button
                className="ob-btn-next"
                onClick={() => navigate('/dashboard')}
                id="quiz-goto-dashboard"
                style={{ fontSize: 'var(--text-lg)', padding: '18px 40px' }}
              >
                Go to My Dashboard <ArrowRight size={18} />
              </button>
              <button
                className="ob-btn-back"
                onClick={() => navigate('/design-studio')}
                id="quiz-goto-studio"
              >
                <Sparkles size={14} /> Try Design Studio
              </button>
            </div>
          </div>
        )}
      </main>

      <style>{`
        .onboarding-page {
          min-height: 100vh;
          background: var(--bg-primary);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }
        .ob-bg { position: absolute; inset: 0; pointer-events: none; }
        .ob-orb { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.2; }
        .ob-orb-1 { width: 500px; height: 500px; background: radial-gradient(circle, #c8860a, transparent); top: -200px; right: -100px; }
        .ob-orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, #6b8f71, transparent); bottom: -100px; left: -100px; }
        .ob-header {
          position: relative; z-index: 1;
          display: flex; align-items: center; justify-content: space-between;
          padding: 28px 40px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .ob-logo { display: flex; align-items: center; gap: 10px; }
        .ob-progress-wrap { width: 280px; }
        .ob-main {
          flex: 1; display: flex; align-items: center; justify-content: center;
          padding: 48px 24px;
          position: relative; z-index: 1;
        }
        .ob-question-wrap { width: 100%; max-width: 860px; }
        .ob-question-header { text-align: center; margin-bottom: 48px; }
        .ob-question { font-size: clamp(1.8rem, 3vw, 2.5rem); margin-bottom: 12px; }
        .ob-subtitle { color: var(--text-muted); font-size: var(--text-lg); }
        .ob-options {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 48px;
        }
        .ob-option {
          background: transparent; border: 2px solid var(--border-subtle);
          border-radius: var(--radius-xl); overflow: hidden;
          cursor: pointer; transition: all var(--transition-base);
          display: flex; flex-direction: column;
        }
        .ob-option:hover { border-color: var(--gold-400); transform: translateY(-4px); box-shadow: var(--shadow-lg); }
        .ob-option-selected {
          border-color: var(--gold-400) !important;
          box-shadow: 0 0 0 4px rgba(232,169,16,0.2), var(--shadow-lg);
          transform: translateY(-4px);
        }
        .ob-option-img-wrap { position: relative; aspect-ratio: 4/3; overflow: hidden; }
        .ob-option-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .ob-option:hover .ob-option-img { transform: scale(1.05); }
        .ob-check {
          position: absolute; top: 10px; right: 10px;
          color: var(--gold-300); background: rgba(0,0,0,0.6);
          border-radius: 50%; width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          animation: scaleIn 0.2s ease;
        }
        .ob-option-label {
          padding: 14px; text-align: center;
          font-weight: 600; font-size: var(--text-sm); color: var(--text-primary);
        }
        .ob-actions { display: flex; gap: 16px; justify-content: center; align-items: center; }
        .ob-btn-next {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--gradient-gold); color: #1a1000;
          font-weight: 700; padding: 14px 32px;
          border-radius: var(--radius-lg); font-size: var(--text-base);
          cursor: pointer; border: none; transition: all var(--transition-base);
        }
        .ob-btn-next:not(.ob-btn-disabled):hover { transform: translateY(-2px); box-shadow: var(--shadow-gold); }
        .ob-btn-disabled { opacity: 0.4; cursor: not-allowed; }
        .ob-btn-back {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--bg-elevated); color: var(--text-secondary);
          font-weight: 500; padding: 14px 24px;
          border-radius: var(--radius-lg); font-size: var(--text-base);
          cursor: pointer; border: 1px solid var(--border-medium);
          transition: all var(--transition-fast);
        }
        .ob-btn-back:hover { color: var(--text-primary); border-color: var(--gold-400); }

        /* Result */
        .ob-result { max-width: 680px; text-align: center; animation: fadeUp 0.5s ease; }
        .ob-result-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(232,169,16,0.12); border: 1px solid var(--border-gold);
          color: var(--gold-300); font-size: var(--text-xs); font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 8px 16px; border-radius: var(--radius-full); margin-bottom: 24px;
        }
        .ob-result-title { font-size: clamp(2rem, 4vw, 3.5rem); margin-bottom: 16px; }
        .ob-result-desc { font-size: var(--text-lg); color: var(--text-secondary); margin-bottom: 36px; line-height: 1.6; }
        .ob-result-img-wrap {
          position: relative; border-radius: var(--radius-2xl);
          overflow: hidden; margin-bottom: 28px;
          border: 1px solid var(--border-gold);
          box-shadow: var(--shadow-gold);
        }
        .ob-result-img { width: 100%; height: 320px; object-fit: cover; }
        .ob-result-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 50%);
          display: flex; align-items: flex-end; padding: 24px;
        }
        .ob-result-traits { display: flex; gap: 10px; flex-wrap: wrap; }
        .ob-trait {
          display: flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,0.15); backdrop-filter: blur(8px);
          color: white; font-size: var(--text-xs); font-weight: 600;
          padding: 6px 12px; border-radius: var(--radius-full);
          border: 1px solid rgba(255,255,255,0.2);
        }
        .ob-result-colors { display: flex; align-items: center; gap: 8px; justify-content: center; margin-bottom: 40px; }
        .ob-color-swatch { width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--border-medium); }
        .ob-result-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

        @media (max-width: 768px) {
          .ob-header { padding: 20px; flex-direction: column; gap: 16px; }
          .ob-progress-wrap { width: 100%; }
          .ob-options { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}
