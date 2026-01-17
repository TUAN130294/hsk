export interface Vocabulary {
  id: number;
  character: string;
  pinyin: string;
  meaning: string;
  meaningEn: string;
  hskLevel: number;
  topic: string;
  strokeCount: number;
  radical: Radical;
  decomposition: string;
  mnemonic: string;
  exampleSentence: string;
  exampleSentencePinyin: string;
  exampleSentenceMeaning: string;
  // Sino-Vietnamese (Hán-Việt) - extracted from meaning
  hanViet?: string;
  toneNumber?: 1 | 2 | 3 | 4 | 5;
}

export interface Radical {
  character: string;
  name: string;
  meaning: string;
  strokeCount: number;
  examples: string[];
}

export interface CardProgress {
  vocabId: number;
  interval: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewedDate: string;
  correctCount: number;
  incorrectCount: number;
  status: 'new' | 'learning' | 'learned' | 'mastered';
  // Enhanced tracking
  listenCorrect?: number;
  listenIncorrect?: number;
}

export type DifficultyRating = 1 | 2 | 3 | 4 | 5;

export interface UserStats {
  totalWordsLearned: number;
  totalReviews: number;
  currentStreak: number;
  longestStreak: number;
  todayNewWords: number;
  todayReviews: number;
  accuracy: number;
  studyTimeMinutes: number;
  // Gamification
  totalXP: number;
  level: number;
  // Listening stats
  listeningSessions: number;
  listeningAccuracy: number;
}

export interface DailyGoal {
  newWordsTarget: number;
  reviewsTarget: number;
  studyMinutesTarget: number;
}

export interface StudyDay {
  date: string; // YYYY-MM-DD format
  newWords: number;
  reviews: number;
  xpEarned: number;
  studyMinutes: number;
  quizScore?: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  type: 'streak' | 'words' | 'reviews' | 'accuracy' | 'xp' | 'level' | 'listening';
  unlockedAt?: string;
}

export interface QuizQuestion {
  id: number;
  type: 'meaning' | 'character' | 'pinyin' | 'listening' | 'sentence';
  question: string;
  correctAnswer: string;
  options: string[];
  vocab: Vocabulary;
  audioOnly?: boolean;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  wrongWords: Vocabulary[];
  xpEarned: number;
  mode: 'standard' | 'listening' | 'timed' | 'hard';
}

export type ViewMode = 'dashboard' | 'learn' | 'review' | 'quiz' | 'vocabulary' | 'radicals' | 'settings' | 'stats' | 'listening' | 'achievements';

export type QuizMode = 'standard' | 'listening' | 'timed' | 'hard' | 'tone';

// XP rewards configuration
export const XP_REWARDS = {
  newWord: 10,
  review: 5,
  correctAnswer: 3,
  perfectQuiz: 50,
  dailyGoalComplete: 25,
  streakDay: 15,
  streakWeek: 100,
  streakMonth: 500,
} as const;

// Level thresholds
export const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 4000,
  5000, 6500, 8000, 10000, 12500, 15000, 18000, 22000, 27000, 33000,
] as const;

// Achievement definitions
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'streak_7', name: 'Tuần lễ đầu tiên', description: 'Học 7 ngày liên tiếp', icon: '🔥', requirement: 7, type: 'streak' },
  { id: 'streak_30', name: 'Tháng kiên trì', description: 'Học 30 ngày liên tiếp', icon: '💪', requirement: 30, type: 'streak' },
  { id: 'streak_100', name: 'Bậc thầy kỷ luật', description: 'Học 100 ngày liên tiếp', icon: '👑', requirement: 100, type: 'streak' },
  { id: 'words_50', name: 'Khởi đầu', description: 'Học 50 từ vựng', icon: '📚', requirement: 50, type: 'words' },
  { id: 'words_150', name: 'HSK 1 Master', description: 'Học 150 từ vựng', icon: '🎯', requirement: 150, type: 'words' },
  { id: 'words_300', name: 'HSK 2 Master', description: 'Học 300 từ vựng', icon: '🏆', requirement: 300, type: 'words' },
  { id: 'words_360', name: 'HSK 3 Master', description: 'Học tất cả 360 từ', icon: '🌟', requirement: 360, type: 'words' },
  { id: 'reviews_100', name: 'Ôn tập siêng năng', description: 'Hoàn thành 100 lượt ôn tập', icon: '🔄', requirement: 100, type: 'reviews' },
  { id: 'reviews_500', name: 'Ôn tập chăm chỉ', description: 'Hoàn thành 500 lượt ôn tập', icon: '💫', requirement: 500, type: 'reviews' },
  { id: 'reviews_1000', name: 'Ôn tập bậc thầy', description: 'Hoàn thành 1000 lượt ôn tập', icon: '🎖️', requirement: 1000, type: 'reviews' },
  { id: 'xp_1000', name: 'Tích lũy 1000 XP', description: 'Kiếm được 1000 điểm kinh nghiệm', icon: '⭐', requirement: 1000, type: 'xp' },
  { id: 'xp_5000', name: 'Tích lũy 5000 XP', description: 'Kiếm được 5000 điểm kinh nghiệm', icon: '🌠', requirement: 5000, type: 'xp' },
  { id: 'level_5', name: 'Cấp độ 5', description: 'Đạt cấp độ 5', icon: '🎮', requirement: 5, type: 'level' },
  { id: 'level_10', name: 'Cấp độ 10', description: 'Đạt cấp độ 10', icon: '🎲', requirement: 10, type: 'level' },
  { id: 'listening_50', name: 'Tai thính', description: 'Hoàn thành 50 bài nghe', icon: '👂', requirement: 50, type: 'listening' },
];

// Helper function to calculate level from XP
export function calculateLevel(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

// Helper function to calculate XP needed for next level
export function xpForNextLevel(currentXP: number): { current: number; needed: number; progress: number } {
  const level = calculateLevel(currentXP);
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] || 0;
  const nextThreshold = LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progress = ((currentXP - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
  return {
    current: currentXP - currentThreshold,
    needed: nextThreshold - currentThreshold,
    progress: Math.min(100, Math.max(0, progress)),
  };
}
