import React from 'react';
import { motion } from 'motion/react';
import { CompletedCampaignRecord } from '../types';
import { X, Sparkles, Coins, CheckCircle2, History, ShieldCheck } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface WalletDrawerProps {
  totalEarned: number;
  history: CompletedCampaignRecord[];
  currencySymbol?: string;
  onClose: () => void;
  onClearHistory: () => void;
}

export const WalletDrawer: React.FC<WalletDrawerProps> = ({
  totalEarned,
  history,
  currencySymbol = '₹',
  onClose,
  onClearHistory
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-stone-950/80 backdrop-blur-md">
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl text-stone-100 flex flex-col max-h-[85vh]"
      >
        {/* Drawer Header */}
        <div className="p-4 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">Your EarnLoop Wallet</h3>
              <p className="text-[10px] text-stone-400">Validated Micro-Rewards</p>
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

        {/* Balance Card */}
        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950 via-stone-900 to-teal-950 border border-emerald-500/40 text-center space-y-1 shadow-lg shadow-emerald-950/30">
            <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-300 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Confirmed Total Earnings</span>
            </div>
            <div className="text-3xl font-black font-mono text-emerald-400">
              {currencySymbol}{totalEarned}
            </div>
            <p className="text-[11px] text-stone-400 font-medium">
              MVP Prototype Balance • Local Session Memory
            </p>
          </div>

          {/* History List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1">
                <History className="w-3.5 h-3.5 text-amber-400" />
                <span>Rewards History</span>
              </h4>
              {history.length > 0 && (
                <button
                  onClick={() => {
                    soundFx.playClick();
                    onClearHistory();
                  }}
                  className="text-[10px] text-rose-400 hover:underline font-bold"
                >
                  Clear History
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center p-8 bg-stone-950/50 rounded-2xl border border-stone-800 text-stone-400 space-y-2">
                <ShieldCheck className="w-8 h-8 text-stone-600 mx-auto" />
                <p className="text-xs font-bold text-stone-300">No rewards unlocked yet!</p>
                <p className="text-[11px] text-stone-500 max-w-xs mx-auto">
                  Complete your first product story campaign and score 3/3 on the quiz to unlock rewards here.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {history.map((record, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-white">{record.campaignTitle}</div>
                        <div className="text-[10px] text-stone-400 font-medium">
                          {record.completedAt} • Quiz Score: {record.score}
                        </div>
                      </div>
                    </div>

                    <div className="text-sm font-black font-mono text-emerald-400">
                      +{currencySymbol}{record.rewardAmount}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
