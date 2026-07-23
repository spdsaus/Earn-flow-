import React from 'react';
import { motion } from 'motion/react';
import { X, Sparkles, Lock, LockOpen, HelpCircle, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface HowItWorksModalProps {
  onClose: () => void;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl text-stone-100 flex flex-col max-h-[85vh]"
      >
        <div className="p-4 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">How EarnLoop Works</h3>
              <p className="text-[10px] text-stone-400">The "Learn to Earn" Micro-Reward Engine</p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-2 rounded-full bg-stone-800 text-stone-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed font-medium">
            <span className="font-black text-amber-300">Why EarnLoop? </span>
            Traditional ads waste your time with forced 30-second video timers. EarnLoop transforms ads into fun 2-minute story quests where you learn real product features and earn real micro-rewards!
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 font-black text-sm shrink-0">
                1
              </div>
              <div>
                <h4 className="text-xs font-black text-white flex items-center gap-1.5">
                  <span>Start & Reserve Pending Reward</span>
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                </h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">
                  Tapping a campaign immediately triggers the Ghost Wallet coin drop. Your reward (e.g., ₹5) is reserved under a locked padlock!
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 font-black text-sm shrink-0">
                2
              </div>
              <div>
                <h4 className="text-xs font-black text-white">
                  Experience Interactive Branching Story
                </h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">
                  Read 3-4 short story steps. Make choices to guide the narrative and absorb 3 key product facts naturally along the way.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 font-black text-sm shrink-0">
                3
              </div>
              <div>
                <h4 className="text-xs font-black text-white">
                  Pass 3 Easy Comprehension Questions
                </h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">
                  Answer 3 straightforward multiple-choice questions based directly on the facts shown in the story.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-emerald-500 text-stone-950 font-black text-sm shrink-0">
                4
              </div>
              <div>
                <h4 className="text-xs font-black text-white flex items-center gap-1.5">
                  <span>Padlock Unlocks & Reward Deposited</span>
                  <LockOpen className="w-3.5 h-3.5 text-emerald-400" />
                </h4>
                <p className="text-[11px] text-emerald-200/90 mt-0.5 leading-relaxed">
                  Get 3/3 right and the padlock snaps open with a confetti fanfare! The reward moves directly into your Total Earned balance.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-stone-950 border-t border-stone-800">
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs rounded-2xl transition-all shadow-md"
          >
            Got It! Let's Earn
          </button>
        </div>
      </motion.div>
    </div>
  );
};
