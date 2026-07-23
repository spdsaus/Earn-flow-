import React from 'react';
import { motion } from 'motion/react';
import { Trophy, CheckCircle2, Sparkles, Target } from 'lucide-react';

interface CampaignProgressBarProps {
  completedCount: number;
  totalCount: number;
}

export const CampaignProgressBar: React.FC<CampaignProgressBarProps> = ({
  completedCount,
  totalCount,
}) => {
  const percentage = totalCount > 0 ? Math.min(100, Math.round((completedCount / totalCount) * 100)) : 0;
  const isAllDone = completedCount >= totalCount && totalCount > 0;

  return (
    <div className="bg-stone-900/90 backdrop-blur-md border-b border-stone-800/80 text-stone-200 py-2.5 px-4 shadow-sm">
      <div className="max-w-md mx-auto space-y-2">
        {/* Top Info row */}
        <div className="flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-1.5 text-stone-300">
            {isAllDone ? (
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Target className="w-3.5 h-3.5 text-amber-400/90" />
            )}
            <span className="font-semibold text-stone-200">
              {isAllDone ? (
                <span className="text-amber-300 font-bold">All Campaigns Mastered! 🎉</span>
              ) : (
                <span>
                  Campaign Progress: <strong className="text-amber-300 font-bold">{completedCount}</strong> of <strong className="text-stone-300">{totalCount}</strong>
                </span>
              )}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[11px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              {percentage}%
            </span>
          </div>
        </div>

        {/* Progress Bar Track */}
        <div className="relative w-full bg-stone-950/80 h-2 rounded-full overflow-hidden border border-stone-800/60 p-[1px]">
          <motion.div
            className={`h-full rounded-full transition-all ${
              isAllDone
                ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-300 shadow-md shadow-emerald-500/20'
                : 'bg-gradient-to-r from-amber-500 to-yellow-300 shadow-md shadow-amber-500/20'
            }`}
            initial={{ width: '0%' }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>

        {/* Goal message sub-label */}
        <div className="flex items-center justify-between text-[10px] text-stone-400 font-medium pt-0.5">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400/80" />
            {isAllDone
              ? 'You unlocked all available rewards!'
              : `${totalCount - completedCount} campaign${totalCount - completedCount > 1 ? 's' : ''} remaining to unlock`}
          </span>
          {isAllDone && (
            <span className="text-emerald-400 font-bold flex items-center gap-0.5">
              <CheckCircle2 className="w-3 h-3" /> Complete
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
