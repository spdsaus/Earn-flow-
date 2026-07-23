import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Campaign } from '../types';
import { Clock, CheckCircle2, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface HomeScreenProps {
  campaigns: Campaign[];
  completedIds: string[];
  totalEarned: number;
  onSelectCampaign: (campaign: Campaign) => void;
  onOpenHowItWorks: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  campaigns,
  completedIds,
  totalEarned,
  onSelectCampaign,
  onOpenHowItWorks
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Sustainability', 'Fitness & Tech', 'Energy'];

  const filteredCampaigns = campaigns.filter(c => {
    if (selectedCategory === 'All') return true;
    return c.category === selectedCategory;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Slogan & Wallet Summary */}
      <div className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Story-Ads</span>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onOpenHowItWorks();
            }}
            className="text-xs font-bold text-stone-400 hover:text-amber-300 transition-colors flex items-center gap-1"
          >
            <span>How it works</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-white leading-tight">
            Learn product stories.<br />
            <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Earn real micro-rewards.
            </span>
          </h1>
          <p className="text-xs text-stone-400 font-medium leading-relaxed">
            Pick a campaign below, complete the 2-minute story, and pass the 3-question quiz to release your locked reward.
          </p>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {categories.map(cat => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                soundFx.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap border ${
                isActive
                  ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md shadow-amber-400/20 font-extrabold'
                  : 'bg-stone-900/80 text-stone-400 hover:text-stone-200 border-stone-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Campaigns Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-extrabold tracking-wider text-stone-400 uppercase">
          <span>Active Campaigns</span>
          <span className="text-[11px] font-bold text-stone-500 font-mono">
            {completedIds.length}/{campaigns.length} Completed
          </span>
        </div>

        <div className="space-y-4">
          {filteredCampaigns.map((campaign, idx) => {
            const isCompleted = completedIds.includes(campaign.id);

            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.06 }}
                onClick={() => {
                  soundFx.playClick();
                  onSelectCampaign(campaign);
                }}
                className={`group relative overflow-hidden rounded-3xl border transition-all cursor-pointer shadow-xl ${
                  isCompleted
                    ? 'bg-stone-900/40 border-stone-850 opacity-80 hover:opacity-100'
                    : 'bg-stone-900/90 border-stone-800 hover:border-amber-500/40 shadow-amber-500/5'
                }`}
              >
                {/* Hero Image */}
                <div className="relative h-44 w-full bg-stone-950 overflow-hidden">
                  <img
                    src={campaign.thumbnail}
                    alt={campaign.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />

                  {/* Top Brand Pill */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 text-stone-200 text-xs font-bold flex items-center gap-1.5 shadow-md">
                    <span>{campaign.brandLogo}</span>
                    <span>{campaign.brandName}</span>
                  </div>

                  {/* Reward Badge */}
                  <div className="absolute top-3 right-3">
                    {isCompleted ? (
                      <div className="px-3 py-1 rounded-full bg-emerald-500/90 text-stone-950 font-black text-xs flex items-center gap-1 shadow-md">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Done (₹{campaign.rewardAmount})</span>
                      </div>
                    ) : (
                      <div className="px-3.5 py-1 rounded-full bg-amber-400 text-stone-950 font-black text-xs flex items-center gap-1 shadow-lg shadow-amber-400/20 ring-1 ring-amber-300">
                        <span>Earn {campaign.currencySymbol}{campaign.rewardAmount}</span>
                      </div>
                    )}
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                      {campaign.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-4 space-y-3">
                  <p className="text-xs text-stone-300 font-medium leading-relaxed line-clamp-2">
                    {campaign.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs border-t border-stone-800/80">
                    <div className="flex items-center gap-3 text-stone-400 text-[11px] font-semibold">
                      <span className="flex items-center gap-1 text-amber-300/90">
                        <Clock className="w-3.5 h-3.5" />
                        {campaign.estimatedMinutes} min story
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-stone-500" />
                        3 Quiz Questions
                      </span>
                    </div>

                    <div className="flex items-center gap-1 font-bold text-amber-400 group-hover:translate-x-0.5 transition-transform">
                      <span>{isCompleted ? 'Replay' : 'Start Story'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

