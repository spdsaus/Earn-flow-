import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, LockOpen, Coins, Sparkles, AlertCircle } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface PendingBadgeProps {
  amount: number;
  currencySymbol?: string;
  status: 'locked' | 'unlocked' | 'failed' | 'idle';
  compact?: boolean;
  onAnimationComplete?: () => void;
}

export const PendingBadge: React.FC<PendingBadgeProps> = ({
  amount,
  currencySymbol = '₹',
  status,
  compact = false,
  onAnimationComplete
}) => {
  const [displayAmount, setDisplayAmount] = useState<number>(0);
  const [isCounting, setIsCounting] = useState<boolean>(false);

  useEffect(() => {
    if (status === 'locked') {
      setIsCounting(true);
      setDisplayAmount(0);
      soundFx.playCoinDrop();

      let current = 0;
      const stepTime = 120; // ms per coin increment
      const interval = setInterval(() => {
        current += 1;
        if (current >= amount) {
          current = amount;
          setDisplayAmount(amount);
          setIsCounting(false);
          clearInterval(interval);
          soundFx.playPadlockLock();
          if (onAnimationComplete) onAnimationComplete();
        } else {
          setDisplayAmount(current);
          soundFx.playCoinDrop();
        }
      }, stepTime);

      return () => clearInterval(interval);
    } else if (status === 'unlocked') {
      setDisplayAmount(amount);
      soundFx.playPadlockUnlock();
      setTimeout(() => {
        soundFx.playSuccessFanfare();
      }, 150);
    } else if (status === 'failed') {
      // Animate back down to zero
      let current = displayAmount;
      soundFx.playFailureTone();
      const interval = setInterval(() => {
        current -= 1;
        if (current <= 0) {
          current = 0;
          setDisplayAmount(0);
          clearInterval(interval);
          if (onAnimationComplete) onAnimationComplete();
        } else {
          setDisplayAmount(current);
        }
      }, 80);

      return () => clearInterval(interval);
    } else {
      setDisplayAmount(amount);
    }
  }, [status, amount]);

  if (compact) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all shadow-sm ${
          status === 'unlocked'
            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 animate-pulse'
            : status === 'failed'
            ? 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40 shadow-amber-500/10'
        }`}
      >
        {status === 'unlocked' ? (
          <LockOpen className="w-3.5 h-3.5 text-emerald-500 animate-bounce" />
        ) : status === 'failed' ? (
          <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
        ) : (
          <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
        )}
        <span className="font-mono text-sm font-black">
          {currencySymbol}{displayAmount}
        </span>
        <span className="text-[10px] uppercase tracking-wider font-semibold opacity-80">
          {status === 'unlocked' ? 'Unlocked' : status === 'failed' ? 'Reset' : 'Pending'}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Outer ambient glow effect */}
      <motion.div
        animate={
          status === 'locked'
            ? { scale: [1, 1.02, 1], opacity: [0.6, 0.9, 0.6] }
            : status === 'unlocked'
            ? { scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }
            : { scale: 1, opacity: 0.3 }
        }
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -inset-1 rounded-2xl blur-md transition-all ${
          status === 'unlocked'
            ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500'
            : status === 'failed'
            ? 'bg-rose-400/30'
            : 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500'
        }`}
      />

      {/* Main Badge Container */}
      <motion.div
        animate={status === 'failed' ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.5 }}
        className={`relative flex items-center justify-between p-4 rounded-2xl border-2 shadow-xl backdrop-blur-md transition-all ${
          status === 'unlocked'
            ? 'bg-gradient-to-br from-emerald-900/90 via-emerald-800/90 to-teal-950 text-white border-emerald-400/60 shadow-emerald-900/30'
            : status === 'failed'
            ? 'bg-stone-900/90 text-stone-300 border-rose-500/40 shadow-rose-950/20'
            : 'bg-gradient-to-br from-amber-950/90 via-amber-900/90 to-stone-950 text-amber-100 border-amber-400/70 shadow-amber-900/40'
        }`}
      >
        <div className="flex items-center gap-3">
          {/* Animated Coin Icon with sparkle */}
          <div className="relative">
            <motion.div
              animate={isCounting ? { rotateY: [0, 180, 360] } : { rotate: 0 }}
              transition={isCounting ? { repeat: Infinity, duration: 0.6 } : {}}
              className={`p-3 rounded-xl flex items-center justify-center ${
                status === 'unlocked'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                  : status === 'failed'
                  ? 'bg-stone-800 text-stone-500'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
              }`}
            >
              <Coins className="w-7 h-7" />
            </motion.div>
            {status === 'unlocked' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                className="absolute -top-1 -right-1 text-yellow-300"
              >
                <Sparkles className="w-4 h-4 fill-amber-300" />
              </motion.div>
            )}
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-200/80 flex items-center gap-1">
              <span>{status === 'unlocked' ? 'Reward Unlocked' : status === 'failed' ? 'Reward Lost' : 'Pending Reward'}</span>
              {isCounting && <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black font-mono tracking-tight">
                {currencySymbol}{displayAmount}
              </span>
              <span className="text-xs font-medium opacity-75">
                {status === 'unlocked' ? 'Ready to Claim' : status === 'failed' ? 'Try Again' : 'Reserved for You'}
              </span>
            </div>
          </div>
        </div>

        {/* Lock / Unlock Icon Badge */}
        <div className="flex flex-col items-center gap-1">
          <AnimatePresence mode="wait">
            {status === 'unlocked' ? (
              <motion.div
                key="unlocked"
                initial={{ scale: 0.5, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                className="p-3 bg-emerald-500 text-emerald-950 rounded-xl shadow-lg shadow-emerald-500/40 ring-2 ring-emerald-300"
              >
                <LockOpen className="w-6 h-6 stroke-[2.5]" />
              </motion.div>
            ) : status === 'failed' ? (
              <motion.div
                key="failed"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="p-3 bg-stone-800 text-rose-400 rounded-xl border border-rose-500/30"
              >
                <AlertCircle className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="locked"
                animate={{ scale: isCounting ? [1, 1.1, 1] : 1 }}
                transition={{ duration: 0.4, repeat: isCounting ? Infinity : 0 }}
                className="p-3 bg-amber-500 text-amber-950 rounded-xl shadow-lg shadow-amber-500/40 ring-2 ring-amber-300/80"
              >
                <Lock className="w-6 h-6 stroke-[2.5]" />
              </motion.div>
            )}
          </AnimatePresence>

          <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-200/90">
            {status === 'unlocked' ? 'OPEN' : status === 'failed' ? 'LOCKED' : 'LOCKED'}
          </span>
        </div>
      </motion.div>
    </div>
  );
};
