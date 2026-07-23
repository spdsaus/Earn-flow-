import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Campaign } from '../types';
import { PendingBadge } from './PendingBadge';
import { CheckCircle2, RotateCcw, ArrowRight, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface ResultScreenProps {
  campaign: Campaign;
  userAnswers: number[];
  onClaimSuccess: () => void;
  onRetry: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  campaign,
  userAnswers,
  onClaimSuccess,
  onRetry,
  onGoHome
}) => {
  // Calculate score
  let correctCount = 0;
  campaign.quiz.forEach((q, idx) => {
    if (userAnswers[idx] === q.correctIndex) {
      correctCount++;
    }
  });

  const isAllCorrect = correctCount === campaign.quiz.length;

  useEffect(() => {
    if (isAllCorrect) {
      // Trigger confetti celebration!
      const end = Date.now() + 1.5 * 1000;
      const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899'];

      (function frame() {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  }, [isAllCorrect]);

  return (
    <div className="space-y-5 pb-12">
      {/* Result Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, type: 'spring' }}
        className="bg-stone-900 rounded-3xl border border-stone-800 p-5 space-y-5 shadow-2xl text-center"
      >
        {/* Core Lock Animation Component */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{isAllCorrect ? 'Verification Passed!' : 'Verification Pending'}</span>
          </div>

          <PendingBadge
            amount={campaign.rewardAmount}
            currencySymbol={campaign.currencySymbol}
            status={isAllCorrect ? 'unlocked' : 'failed'}
          />
        </div>

        {/* Outcome Message */}
        {isAllCorrect ? (
          <div className="space-y-2 bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/30 text-emerald-200">
            <div className="inline-flex p-3 rounded-full bg-emerald-500 text-stone-950 shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h2 className="text-2xl font-black text-white">
              Reward Confirmed!
            </h2>
            <p className="text-xs text-emerald-300 font-semibold max-w-xs mx-auto leading-relaxed">
              You answered 3 out of 3 questions correctly! Your padlock unlocked and {campaign.currencySymbol}{campaign.rewardAmount} is ready to be added to your total wallet.
            </p>
          </div>
        ) : (
          <div className="space-y-2 bg-stone-950/80 p-4 rounded-2xl border border-rose-500/30 text-stone-300">
            <div className="inline-flex p-3 rounded-full bg-stone-800 text-rose-400 border border-rose-500/30">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-black text-white">
              Reward Reset ({correctCount}/3 Correct)
            </h2>
            <p className="text-xs text-stone-400 font-medium max-w-xs mx-auto leading-relaxed">
              The padlock remains locked for now. You need 3 out of 3 correct answers to release the reward. No stress — you can retry this campaign anytime!
            </p>
          </div>
        )}

        {/* Quiz Review Answers List */}
        <div className="space-y-2 text-left">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Quiz Breakdown & Explanations</span>
          </h4>

          <div className="space-y-2">
            {campaign.quiz.map((q, qIdx) => {
              const isCorrect = userAnswers[qIdx] === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className={`p-3 rounded-2xl border text-xs space-y-1 ${
                    isCorrect
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                      : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>Q{qIdx + 1}: {q.question}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-black ${
                      isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {isCorrect ? 'Correct' : 'Missed'}
                    </span>
                  </div>

                  <p className="text-[11px] text-stone-400 leading-snug">
                    <span className="font-semibold text-stone-300">Correct Answer: </span>
                    {q.options[q.correctIndex]}
                  </p>

                  {!isCorrect && (
                    <p className="text-[10px] text-amber-300/80 italic font-medium">
                      💡 {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-3 space-y-2">
          {isAllCorrect ? (
            <button
              onClick={() => {
                soundFx.playClick();
                onClaimSuccess();
              }}
              className="w-full py-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 hover:from-emerald-300 hover:to-teal-300 text-stone-950 font-black text-sm rounded-2xl transition-all shadow-xl shadow-emerald-500/30 flex items-center justify-center gap-2 active:scale-95 ring-2 ring-emerald-300"
            >
              <Sparkles className="w-4 h-4 fill-stone-950" />
              <span>Claim {campaign.currencySymbol}{campaign.rewardAmount} & Return Home</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  onRetry();
                }}
                className="py-3.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-stone-950 font-black text-xs rounded-2xl transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Story Again</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  onGoHome();
                }}
                className="py-3.5 bg-stone-800 hover:bg-stone-750 text-stone-200 font-bold text-xs rounded-2xl transition-all border border-stone-700 flex items-center justify-center gap-1.5"
              >
                <span>Try Other Campaign</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
