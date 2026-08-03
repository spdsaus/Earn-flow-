export interface Choice {
  id: string;
  text: string;
  nextStepId: string;
  factLearned?: string;
}

export interface StoryStep {
  id: string;
  title: string;
  text: string;
  image: string;
  videoUrl?: string;
  imageAlt?: string;
  badge?: string;
  factLearned?: string;
  choices: Choice[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Campaign {
  id: string;
  title: string;
  brandName: string;
  brandLogo: string;
  category: 'Sustainability' | 'Fitness & Tech' | 'Energy' | 'Nutrition';
  rewardAmount: number; // e.g. 5 for ₹5
  currencySymbol: string; // e.g. '₹'
  estimatedMinutes: number;
  thumbnail: string;
  tagline: string;
  description: string;
  factsToLearn: string[];
  storySteps: Record<string, StoryStep>; // stepId -> StoryStep
  initialStepId: string;
  quiz: QuizQuestion[];
}

export interface CompletedCampaignRecord {
  campaignId: string;
  campaignTitle: string;
  rewardAmount: number;
  completedAt: string;
  score: string;
}

export interface UserWalletState {
  totalEarned: number;
  completedCampaignIds: string[];
  history: CompletedCampaignRecord[];
}

export type AppScreen = 'home' | 'start' | 'story' | 'quiz' | 'result';
