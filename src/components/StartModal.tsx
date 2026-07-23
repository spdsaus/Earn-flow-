import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Campaign } from '../types';
import { PendingBadge } from './PendingBadge';
import { Sparkles, ArrowRight, X, ShieldAlert, CheckCircle } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface StartModalProps {
  campaign: Campaign;
  isAlreadyCompleted: boolean;
  onClose: () => void;
  onConfirmStart: () => void;
}

export const StartModal: React.FC<StartModalProps> = ({
  campaign,
  isAlreadyCompleted,
  onClose,
  onConfirmStart
}) => {
  const [hasTriggeredAnimation, setHasTriggeredAnimation] = useState<boolean>(false);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-stone-950/80 backdrop-blur-md">
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl text-stone-100 flex flex-col max-h-[90vh]"
      >
        {/* Top Image Banner */}
        <div className="relative h-44 w-full bg-stone-950 shrink-0">
          <img
            src={campaign.thumbnail}
            alt={campaign.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-transparent" />

          {/* Close button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-stone-950/70 hover:bg-stone-900 text-stone-300 transition-colors border border-stone-700/60"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Brand Logo & Name */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1">
                <span>{campaign.brandLogo}</span>
                <span>{campaign.brandName}</span>
              </div>
              <h2 className="text-xl font-black text-white leading-tight">
                {campaign.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Emotional Core: Animated Pending Balance Badge */}
          <div className="space-y-1">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 text-center flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <span>Ghost Wallet Pending Reservation</span>
            </div>
            
            <PendingBadge
              amount={campaign.rewardAmount}
              currencySymbol={campaign.currencySymbol}
              status="locked"
              onAnimationComplete={() => setHasTriggeredAnimation(true)}
            />
          </div>

          {/* Explanation note */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs space-y-2">
            <div className="font-extrabold flex items-center gap-1.5 text-amber-300">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>How your {campaign.currencySymbol}{campaign.rewardAmount} reward gets unlocked:</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1 text-stone-300 text-[11px] font-medium leading-relaxed">
              <li>Go through the 3-minute interactive product story.</li>
              <li>Learn 3 key facts embedded naturally in the choices.</li>
              <li>Answer all 3 quiz questions correctly at the end.</li>
            </ol>
            <p className="text-[10px] text-amber-300/80 italic font-semibold pt-0.5">
              🔒 The reward stays locked in your pending badge until you pass the quiz!
            </p>
          </div>

          {/* What you'll learn list */}
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
              Facts You Will Learn:
            </h4>
            <div className="space-y-1.5">
              {campaign.factsToLearn.map((fact, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs text-stone-300 bg-stone-950/50 p-2.5 rounded-xl border border-stone-800"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{fact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-850 flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="px-4 py-3 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-bold rounded-2xl transition-all"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              onConfirmStart();
            }}
            className="flex-1 py-3.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-stone-950 font-black text-sm rounded-2xl transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 active:scale-95 ring-2 ring-amber-300/60"
          >
            <span>{isAlreadyCompleted ? 'Replay Story' : `Start Story & Lock ${campaign.currencySymbol}${campaign.rewardAmount}`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
