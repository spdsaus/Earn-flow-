import React, { useState } from 'react';
import { Coins, Volume2, VolumeX, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface HeaderProps {
  totalEarned: number;
  currencySymbol?: string;
  onOpenHistory: () => void;
  onOpenHowItWorks: () => void;
  onResetProgress: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalEarned,
  currencySymbol = '₹',
  onOpenHistory,
  onOpenHowItWorks,
  onResetProgress,
}) => {
  const [isMuted, setIsMuted] = useState<boolean>(soundFx.getIsMuted());

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundFx.setMuted(nextMuted);
    if (!nextMuted) soundFx.playClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-950/80 backdrop-blur-xl border-b border-stone-800/60 text-stone-100">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-stone-950 font-black shadow-md shadow-amber-500/10">
            <Coins className="w-4 h-4 fill-stone-950 text-stone-950" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-black text-base tracking-tight text-white">
              EarnLoop
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Total Wallet Pill */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenHistory();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all active:scale-95 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono font-black text-sm text-emerald-300">
              {currencySymbol}{totalEarned}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-amber-300 transition-colors border border-stone-800"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-stone-600" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Help */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenHowItWorks();
            }}
            className="p-2 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-stone-200 transition-colors border border-stone-800"
            title="How EarnLoop Works"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Reset Demo */}
          <button
            onClick={() => {
              soundFx.playClick();
              onResetProgress();
            }}
            className="p-2 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-500 hover:text-rose-400 transition-colors border border-stone-800"
            title="Reset Demo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};

