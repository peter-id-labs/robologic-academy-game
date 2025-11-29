
import React, { useState } from 'react';
import { Quiz } from '../types';

interface QuizModalProps {
  topicTitle: string;
  topicContent: string;
  quiz: Quiz;
  onComplete: () => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ topicTitle, topicContent, quiz, onComplete }) => {
  const [step, setStep] = useState<'learn' | 'quiz'>('learn');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleAnswer = () => {
    if (selectedOption === null) return;
    const correct = selectedOption === quiz.correctIndex;
    setIsCorrect(correct);
    if (correct) {
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border-2 border-cyan-500/50 rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-cyan-400">⚡</span> 
            {step === 'learn' ? "DATABASE MATERI" : "VERIFIKASI LOGIKA"}
          </h2>
          <div className="flex gap-1">
             <div className={`w-3 h-3 rounded-full ${step === 'learn' ? 'bg-cyan-500' : 'bg-slate-700'}`}></div>
             <div className={`w-3 h-3 rounded-full ${step === 'quiz' ? 'bg-cyan-500' : 'bg-slate-700'}`}></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {step === 'learn' ? (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-2xl font-bold text-cyan-100">{topicTitle}</h3>
              <div className="prose prose-invert prose-p:text-slate-300 max-w-none bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                <p className="whitespace-pre-line leading-relaxed">{topicContent}</p>
              </div>
              <div className="flex justify-end mt-6">
                <button 
                  onClick={() => setStep('quiz')}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-lg transition-all flex items-center gap-2"
                >
                  LANJUT KE KUIS →
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-yellow-500">
                <p className="text-lg text-white font-medium">{quiz.question}</p>
              </div>

              <div className="grid gap-3">
                {quiz.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                        if (isCorrect !== true) setSelectedOption(idx);
                    }}
                    className={`
                      w-full text-left p-4 rounded-lg border transition-all relative
                      ${selectedOption === idx 
                        ? (isCorrect === true ? 'bg-green-900/50 border-green-500' : (isCorrect === false ? 'bg-red-900/50 border-red-500' : 'bg-cyan-900/30 border-cyan-500'))
                        : 'bg-slate-800 border-slate-700 hover:bg-slate-700'}
                    `}
                  >
                    <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + idx)}.</span>
                    <span className="text-slate-200">{opt}</span>
                    
                    {selectedOption === idx && isCorrect === true && (
                        <span className="absolute right-4 text-green-400 font-bold">BENAR! ✅</span>
                    )}
                  </button>
                ))}
              </div>

              {isCorrect === false && (
                <div className="bg-red-900/20 text-red-300 p-3 rounded text-sm text-center">
                   Jawaban salah. Coba lagi!
                </div>
              )}

              <div className="flex justify-end">
                <button 
                  onClick={handleAnswer}
                  disabled={selectedOption === null || isCorrect === true}
                  className="bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-8 rounded-lg transition-all"
                >
                  JAWAB
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizModal;
