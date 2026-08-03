import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Campaign, StoryStep } from '../types';
import { PendingBadge } from './PendingBadge';
import { Sparkles, ArrowRight, Lightbulb, ChevronRight, X, Volume2, VolumeX } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface StoryScreenProps {
  campaign: Campaign;
  onFinishStory: () => void;
  onExit: () => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({
  campaign,
  onFinishStory,
  onExit
}) => {
  const [currentStepId, setCurrentStepId] = useState<string>(campaign.initialStepId);
  const [learnedFacts, setLearnedFacts] = useState<string[]>([]);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentStep: StoryStep = campaign.storySteps[currentStepId] || campaign.storySteps[campaign.initialStepId];

  const stepKeys = Object.keys(campaign.storySteps);
  const totalSteps = stepKeys.length;
  const currentStepIndex = Math.max(1, stepKeys.indexOf(currentStepId) + 1);

  const handleChoose = (choiceId: string, nextStepId: string, factLearned?: string) => {
    soundFx.playClick();
    setSelectedChoiceId(choiceId);

    if (factLearned && !learnedFacts.includes(factLearned)) {
      setLearnedFacts(prev => [...prev, factLearned]);
    }

    setTimeout(() => {
      setSelectedChoiceId(null);
      if (nextStepId === 'FINISH') {
        onFinishStory();
      } else if (campaign.storySteps[nextStepId]) {
        setCurrentStepId(nextStepId);
      } else {
        onFinishStory();
      }
    }, 250);
  };

  const toggleMute = () => {
    setIsMuted(prev => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  return (
    <div className="space-y-4 pb-12">
      <div className="sticky top-14 z-30 bg-stone-950/90 backdrop-blur-md p-3 rounded-2xl border border-stone-800 shadow-xl flex items-center justify-between gap-2">
        <button
          onClick={() => {
            soundFx.playClick();
            onExit();
          }}
          className="p-1.5 rounded-xl bg-stone-900 text-stone-400 hover:text-white transition-colors border border-stone-800"
          title="Exit Story"
        >
          <X className="w-4 h-4" />
        </button>

        <PendingBadge
          amount={campaign.rewardAmount}
          currencySymbol={campaign.currencySymbol}
          status="locked"
          compact={true}
        />

        <div className="text-[11px] font-black text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
          {currentStepIndex}/{totalSteps}
        </div>
      </div>

      <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
        <motion.div
          className="bg-amber-400 h-full rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${(currentStepIndex / totalSteps) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStepId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="bg-stone-900 rounded-3xl border border-stone-800 overflow-hidden shadow-2xl space-y-4"
        >
          <div className="relative h-56 w-full bg-stone-950 overflow-hidden">
            {currentStep.videoUrl ? (
              <video
                ref={videoRef}
                key={currentStep.videoUrl}
                src={currentStep.videoUrl}
                poster={currentStep.image}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={currentStep.image}
                alt={currentStep.imageAlt || currentStep.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent pointer-events-none" />

            {currentStep.videoUrl && (
              <button
                onClick={toggleMute}
                className="absolute top-3 right-3 p-2 rounded-full bg-stone-950/70 backdrop-blur-md border border-stone-700 text-white"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}

            {currentStep.badge && (
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-black flex items-center gap-1 shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentStep.badge}</span>
              </div>
            )}

            <div className="absolute bottom-3 left-4 right-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                {campaign.brandName} Story
              </span>
              <h2 className="text-xl font-black text-white leading-tight">
                {currentStep.title}
              </h2>
            </div>
          </div>

          <div className="px-5 space-y-4">
            <p className="text-sm font-medium text-stone-200 leading-relaxed bg-stone-950/40 p-3.5 rounded-2xl border border-stone-800/80">
              {currentStep.text}
            </p>

            {learnedFacts.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200 text-xs flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-300">Fact Discovered: </span>
                  <span className="text-stone-300">{learnedFacts[learnedFacts.length - 1]}</span>
                </div>
              </div>
            )}

            <div className="pt-2 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400/90 flex items-center gap-1">
                <span>Choose How the Story Continues:</span>
              </span>

              <div className="space-y-2.5 pb-5">
                {currentStep.choices.map((choice) => {
                  const isSelected = selectedChoiceId === choice.id;

                  return (
                    <motion.button
                      key={choice.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleChoose(choice.id, choice.nextStepId, choice.factLearned)}
                      className={`w-full p-4 rounded-2xl text-left font-bold text-xs transition-all flex items-center justify-between gap-3 border shadow-md ${
                        isSelected
                          ? 'bg-amber-400 text-stone-950 border-amber-300 scale-[0.99] shadow-amber-400/30'
                          : 'bg-stone-800/90 hover:bg-stone-750 text-stone-100 border-stone-700 hover:border-amber-400/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                            isSelected ? 'bg-stone-950 text-amber-400' : 'bg-stone-700 text-amber-300'
                          }`}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </div>
                        <span className="leading-snug">{choice.text}</span>
                      </div>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'translate-x-1 text-stone-950' : 'text-amber-400'
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
