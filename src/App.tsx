/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Campaign, AppScreen, CompletedCampaignRecord } from './types';
import { DEMO_CAMPAIGNS } from './data/campaigns';
import { Header } from './components/Header';
import { CampaignProgressBar } from './components/CampaignProgressBar';
import { HomeScreen } from './components/HomeScreen';
import { StartModal } from './components/StartModal';
import { StoryScreen } from './components/StoryScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { WalletDrawer } from './components/WalletDrawer';
import { HowItWorksModal } from './components/HowItWorksModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);

  // Local storage state
  const [totalEarned, setTotalEarned] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('earnloop_total_earned');
      return saved ? JSON.parse(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('earnloop_completed_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [history, setHistory] = useState<CompletedCampaignRecord[]>(() => {
    try {
      const saved = localStorage.getItem('earnloop_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isWalletOpen, setIsWalletOpen] = useState<boolean>(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState<boolean>(false);

  // Save state to local storage
  useEffect(() => {
    try {
      localStorage.setItem('earnloop_total_earned', JSON.stringify(totalEarned));
      localStorage.setItem('earnloop_completed_ids', JSON.stringify(completedIds));
      localStorage.setItem('earnloop_history', JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [totalEarned, completedIds, history]);

  // Handlers
  const handleSelectCampaign = (campaign: Campaign) => {
    setActiveCampaign(campaign);
    setCurrentScreen('start');
  };

  const handleConfirmStart = () => {
    setUserAnswers([]);
    setCurrentScreen('story');
  };

  const handleFinishStory = () => {
    setCurrentScreen('quiz');
  };

  const handleCompleteQuiz = (answers: number[]) => {
    setUserAnswers(answers);
    setCurrentScreen('result');
  };

  const handleClaimSuccess = () => {
    if (!activeCampaign) return;

    const amount = activeCampaign.rewardAmount;
    setTotalEarned(prev => prev + amount);

    if (!completedIds.includes(activeCampaign.id)) {
      setCompletedIds(prev => [...prev, activeCampaign.id]);
    }

    const newRecord: CompletedCampaignRecord = {
      campaignId: activeCampaign.id,
      campaignTitle: activeCampaign.title,
      rewardAmount: amount,
      completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      score: '3/3'
    };

    setHistory(prev => [newRecord, ...prev]);
    setActiveCampaign(null);
    setCurrentScreen('home');
  };

  const handleRetryStory = () => {
    setUserAnswers([]);
    setCurrentScreen('story');
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset demo progress? This will reset your Total Earned balance and clear completed campaigns.')) {
      setTotalEarned(0);
      setCompletedIds([]);
      setHistory([]);
      localStorage.removeItem('earnloop_total_earned');
      localStorage.removeItem('earnloop_completed_ids');
      localStorage.removeItem('earnloop_history');
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('earnloop_history');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950 antialiased flex flex-col">
      {/* Top Header */}
      <Header
        totalEarned={totalEarned}
        onOpenHistory={() => setIsWalletOpen(true)}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onResetProgress={handleResetProgress}
      />

      {/* Visual Campaign Completion Progress Bar */}
      <CampaignProgressBar
        completedCount={completedIds.length}
        totalCount={DEMO_CAMPAIGNS.length}
      />

      {/* Main Container Containerized for Mobile-first View */}
      <main className="flex-1 max-w-md w-full mx-auto px-4 py-4 relative">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <HomeScreen
                campaigns={DEMO_CAMPAIGNS}
                completedIds={completedIds}
                totalEarned={totalEarned}
                onSelectCampaign={handleSelectCampaign}
                onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
              />
            </motion.div>
          )}

          {currentScreen === 'story' && activeCampaign && (
            <motion.div
              key="story"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <StoryScreen
                campaign={activeCampaign}
                onFinishStory={handleFinishStory}
                onExit={() => {
                  setActiveCampaign(null);
                  setCurrentScreen('home');
                }}
              />
            </motion.div>
          )}

          {currentScreen === 'quiz' && activeCampaign && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <QuizScreen
                campaign={activeCampaign}
                onCompleteQuiz={handleCompleteQuiz}
              />
            </motion.div>
          )}

          {currentScreen === 'result' && activeCampaign && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <ResultScreen
                campaign={activeCampaign}
                userAnswers={userAnswers}
                onClaimSuccess={handleClaimSuccess}
                onRetry={handleRetryStory}
                onGoHome={() => {
                  setActiveCampaign(null);
                  setCurrentScreen('home');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Modal */}
        <AnimatePresence>
          {currentScreen === 'start' && activeCampaign && (
            <StartModal
              campaign={activeCampaign}
              isAlreadyCompleted={completedIds.includes(activeCampaign.id)}
              onClose={() => {
                setActiveCampaign(null);
                setCurrentScreen('home');
              }}
              onConfirmStart={handleConfirmStart}
            />
          )}
        </AnimatePresence>

        {/* Wallet History Drawer */}
        <AnimatePresence>
          {isWalletOpen && (
            <WalletDrawer
              totalEarned={totalEarned}
              history={history}
              onClose={() => setIsWalletOpen(false)}
              onClearHistory={handleClearHistory}
            />
          )}
        </AnimatePresence>

        {/* How It Works Modal */}
        <AnimatePresence>
          {isHowItWorksOpen && (
            <HowItWorksModal
              onClose={() => setIsHowItWorksOpen(false)}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      <footer className="py-4 border-t border-stone-900 bg-stone-950 text-center text-[11px] text-stone-500">
        <p>EarnLoop MVP Prototype • Interactive "Learn to Earn" Platform</p>
      </footer>
    </div>
  );
}
