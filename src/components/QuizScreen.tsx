import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Campaign, QuizQuestion } from '../types';
import { PendingBadge } from './PendingBadge';
import { Check, HelpCircle, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface QuizScreenProps {
  campaign: Campaign;
  onCompleteQuiz: (userAnswers: number[]) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  campaign,
  onCompleteQuiz
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQ: QuizQuestion = campaign.quiz[currentQuestionIndex];
  const totalQuestions = campaign.quiz.length;

  const handleSelectOption = (optionIndex: number) => {
    soundFx.playClick();
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    soundFx.playClick();
    const updatedAnswers = [...userAnswers, selectedOption];
    setUserAnswers(updatedAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex + 1 < totalQuestions) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onCompleteQuiz(updatedAnswers);
    }
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Sticky Pending Reward Header */}
      <div className="sticky top-14 z-30 bg-stone-900/95 backdrop-blur-md p-3 rounded-2xl border border-stone-800 shadow-xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Reward Quiz</span>
        </div>

        <PendingBadge
          amount={campaign.rewardAmount}
          currencySymbol={campaign.currencySymbol}
          status="locked"
          compact={true}
        />

        <div className="text-[11px] font-black text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
          Q {currentQuestionIndex + 1}/{totalQuestions}
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden">
        <motion.div
          className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="bg-stone-900 rounded-3xl border border-stone-800 p-5 space-y-5 shadow-2xl"
        >
          {/* Question Header */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
              <HelpCircle className="w-3 h-3 text-amber-400" />
              <span>Comprehension Check</span>
            </div>
            <h3 className="text-lg font-black text-white leading-snug">
              {currentQ.question}
            </h3>
          </div>

          {/* Answer Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full p-4 rounded-2xl text-left font-bold text-xs transition-all flex items-center justify-between gap-3 border ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-stone-950 border-amber-300 shadow-lg shadow-amber-400/20 ring-2 ring-amber-300'
                      : 'bg-stone-800/80 hover:bg-stone-750 text-stone-200 border-stone-700/80 hover:border-amber-400/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                        isSelected
                          ? 'bg-stone-950 text-amber-300'
                          : 'bg-stone-700 text-stone-300'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <span className="leading-snug">{option}</span>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-stone-950 text-amber-400 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="pt-2">
            <button
              disabled={selectedOption === null}
              onClick={handleNext}
              className={`w-full py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                selectedOption === null
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-750'
                  : 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-stone-950 hover:from-amber-300 hover:to-yellow-300 shadow-amber-500/20 active:scale-95 ring-2 ring-amber-300/60'
              }`}
            >
              <span>{currentQuestionIndex + 1 === totalQuestions ? 'Submit Answers & Check Lock' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
