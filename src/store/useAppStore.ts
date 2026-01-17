import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Vocabulary, CardProgress, UserStats, ViewMode, DifficultyRating, DailyGoal, StudyDay, QuizMode } from '../types';
import { allVocabulary } from '../data';
import { XP_REWARDS, calculateLevel, ACHIEVEMENTS } from '../types';

interface AppState {
    // Navigation
    currentView: ViewMode;
    setCurrentView: (view: ViewMode) => void;

    // Vocabulary
    vocabulary: Vocabulary[];
    selectedHskLevels: number[];
    setSelectedHskLevels: (levels: number[]) => void;
    getFilteredByHskLevel: () => Vocabulary[];

    // Learning Session
    currentCardIndex: number;
    setCurrentCardIndex: (index: number) => void;
    sessionCards: Vocabulary[];
    setSessionCards: (cards: Vocabulary[]) => void;
    isFlipped: boolean;
    setIsFlipped: (flipped: boolean) => void;

    // Card Progress
    cardProgress: Record<number, CardProgress>;
    updateCardProgress: (vocabId: number, rating: DifficultyRating) => void;
    getCardsForReview: () => Vocabulary[];
    getNewCards: (limit: number) => Vocabulary[];
    getWeakCards: () => Vocabulary[];

    // Stats & Gamification
    stats: UserStats;
    addXP: (amount: number, reason: string) => void;

    // Daily Goals
    dailyGoal: DailyGoal;
    setDailyGoal: (goal: Partial<DailyGoal>) => void;
    getDailyProgress: () => { newWords: number; reviews: number; goalsMet: boolean };

    // Study History
    studyHistory: StudyDay[];
    getStudyStreak: () => number;
    getStudyCalendar: (days: number) => StudyDay[];

    // Achievements
    unlockedAchievements: string[];
    checkAchievements: () => string[];

    // Search & Filter
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    filteredVocabulary: () => Vocabulary[];

    // Streak
    lastStudyDate: string | null;
    checkAndUpdateStreak: () => void;

    // Settings
    settings: {
        dailyNewCards: number;
        dailyReviewCards: number;
        autoPlayAudio: boolean;
        showHanViet: boolean;
        quizMode: QuizMode;
    };
    updateSettings: (settings: Partial<AppState['settings']>) => void;

    // Reset
    resetProgress: () => void;
}

// Type for persisted state subset
interface PersistedState {
    cardProgress: Record<number, CardProgress>;
    stats: UserStats;
    lastStudyDate: string | null;
    settings: AppState['settings'];
    selectedHskLevels: number[];
    dailyGoal: DailyGoal;
    studyHistory: StudyDay[];
    unlockedAchievements: string[];
}

const initialStats: UserStats = {
    totalWordsLearned: 0,
    totalReviews: 0,
    currentStreak: 1,
    longestStreak: 1,
    todayNewWords: 0,
    todayReviews: 0,
    accuracy: 0,
    studyTimeMinutes: 0,
    totalXP: 0,
    level: 1,
    listeningSessions: 0,
    listeningAccuracy: 0,
};

const initialDailyGoal: DailyGoal = {
    newWordsTarget: 10,
    reviewsTarget: 30,
    studyMinutesTarget: 15,
};

const initialSettings = {
    dailyNewCards: 10,
    dailyReviewCards: 50,
    autoPlayAudio: true,
    showHanViet: true,
    quizMode: 'standard' as QuizMode,
};

function calculateSRS(card: CardProgress, rating: DifficultyRating): CardProgress {
    let interval = card.interval;
    let easeFactor = card.easeFactor;
    let repetitions = card.repetitions;
    let correctCount = card.correctCount;
    let incorrectCount = card.incorrectCount;

    if (rating < 3) {
        repetitions = 0;
        interval = 1;
        incorrectCount++;
    } else {
        if (repetitions === 0) interval = 1;
        else if (repetitions === 1) interval = 3;
        else interval = Math.round(interval * easeFactor);
        repetitions++;
        correctCount++;
    }

    easeFactor = easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
    easeFactor = Math.max(1.3, easeFactor);

    const today = new Date();
    const nextReview = new Date(today.getTime() + interval * 24 * 60 * 60 * 1000);

    let status: CardProgress['status'] = 'learning';
    if (repetitions >= 5) status = 'mastered';
    else if (repetitions >= 2) status = 'learned';
    else if (repetitions === 0) status = 'new';

    return {
        ...card, interval, easeFactor, repetitions, correctCount, incorrectCount,
        nextReviewDate: nextReview.toISOString(), lastReviewedDate: today.toISOString(), status
    };
}

function isSameDay(date1: Date, date2: Date): boolean {
    return date1.toDateString() === date2.toDateString();
}

function isYesterday(date1: Date, date2: Date): boolean {
    const yesterday = new Date(date2);
    yesterday.setDate(yesterday.getDate() - 1);
    return date1.toDateString() === yesterday.toDateString();
}

function getTodayString(): string {
    return new Date().toISOString().split('T')[0];
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            // Navigation
            currentView: 'dashboard',
            setCurrentView: (view) => set({ currentView: view }),

            // Vocabulary
            vocabulary: allVocabulary,
            selectedHskLevels: [1, 2, 3],
            setSelectedHskLevels: (levels) => set({ selectedHskLevels: levels }),
            getFilteredByHskLevel: () => {
                const { vocabulary, selectedHskLevels } = get();
                return vocabulary.filter(v => selectedHskLevels.includes(v.hskLevel));
            },

            // Learning Session
            currentCardIndex: 0,
            setCurrentCardIndex: (index) => set({ currentCardIndex: index }),
            sessionCards: [],
            setSessionCards: (cards) => set({ sessionCards: cards, currentCardIndex: 0 }),
            isFlipped: false,
            setIsFlipped: (flipped) => set({ isFlipped: flipped }),

            // Card Progress
            cardProgress: {},
            updateCardProgress: (vocabId, rating) => {
                const { cardProgress, stats, lastStudyDate, studyHistory } = get();
                const existing = cardProgress[vocabId] || {
                    vocabId, interval: 1, easeFactor: 2.5, repetitions: 0,
                    nextReviewDate: new Date().toISOString(), lastReviewedDate: new Date().toISOString(),
                    correctCount: 0, incorrectCount: 0, status: 'new' as const,
                };
                const updated = calculateSRS(existing, rating);
                const isNew = !cardProgress[vocabId];
                const today = new Date();
                const todayStr = today.toDateString();
                const isNewDay = !lastStudyDate || new Date(lastStudyDate).toDateString() !== todayStr;

                // Calculate XP
                let xpGained = isNew ? XP_REWARDS.newWord : XP_REWARDS.review;
                if (rating >= 4) xpGained += XP_REWARDS.correctAnswer;

                // Update study history
                const todayKey = getTodayString();
                const existingDay = studyHistory.find(d => d.date === todayKey);
                const updatedHistory = existingDay
                    ? studyHistory.map(d => d.date === todayKey ? {
                        ...d,
                        newWords: d.newWords + (isNew ? 1 : 0),
                        reviews: d.reviews + 1,
                        xpEarned: d.xpEarned + xpGained,
                    } : d)
                    : [...studyHistory, {
                        date: todayKey,
                        newWords: isNew ? 1 : 0,
                        reviews: 1,
                        xpEarned: xpGained,
                        studyMinutes: 0,
                    }];

                const newTotalXP = stats.totalXP + xpGained;
                const newLevel = calculateLevel(newTotalXP);

                set({
                    cardProgress: { ...cardProgress, [vocabId]: updated },
                    stats: {
                        ...stats,
                        totalReviews: stats.totalReviews + 1,
                        todayReviews: isNewDay ? 1 : stats.todayReviews + 1,
                        totalWordsLearned: isNew ? stats.totalWordsLearned + 1 : stats.totalWordsLearned,
                        todayNewWords: isNewDay ? (isNew ? 1 : 0) : (isNew ? stats.todayNewWords + 1 : stats.todayNewWords),
                        totalXP: newTotalXP,
                        level: newLevel,
                    },
                    lastStudyDate: todayStr,
                    studyHistory: updatedHistory.slice(-365), // Keep last year
                });

                // Check achievements
                get().checkAchievements();
            },

            getCardsForReview: () => {
                const { vocabulary, cardProgress, selectedHskLevels } = get();
                const today = new Date();
                return vocabulary.filter((v) => {
                    if (!selectedHskLevels.includes(v.hskLevel)) return false;
                    const progress = cardProgress[v.id];
                    if (!progress) return false;
                    return new Date(progress.nextReviewDate) <= today;
                });
            },

            getNewCards: (limit) => {
                const { vocabulary, cardProgress, selectedHskLevels } = get();
                return vocabulary
                    .filter((v) => selectedHskLevels.includes(v.hskLevel) && !cardProgress[v.id])
                    .slice(0, limit);
            },

            getWeakCards: () => {
                const { vocabulary, cardProgress, selectedHskLevels } = get();
                return vocabulary.filter((v) => {
                    if (!selectedHskLevels.includes(v.hskLevel)) return false;
                    const progress = cardProgress[v.id];
                    if (!progress) return false;
                    const accuracy = progress.correctCount / (progress.correctCount + progress.incorrectCount);
                    return accuracy < 0.6 || progress.status === 'learning';
                });
            },

            // Stats & Gamification
            stats: initialStats,
            addXP: (amount, _reason) => {
                const { stats } = get();
                const newTotalXP = stats.totalXP + amount;
                const newLevel = calculateLevel(newTotalXP);
                set({
                    stats: {
                        ...stats,
                        totalXP: newTotalXP,
                        level: newLevel,
                    }
                });
            },

            // Daily Goals
            dailyGoal: initialDailyGoal,
            setDailyGoal: (goal) => {
                const { dailyGoal } = get();
                set({ dailyGoal: { ...dailyGoal, ...goal } });
            },
            getDailyProgress: () => {
                const { stats, dailyGoal } = get();
                const goalsMet = stats.todayNewWords >= dailyGoal.newWordsTarget &&
                                 stats.todayReviews >= dailyGoal.reviewsTarget;
                return {
                    newWords: stats.todayNewWords,
                    reviews: stats.todayReviews,
                    goalsMet,
                };
            },

            // Study History
            studyHistory: [],
            getStudyStreak: () => {
                const { studyHistory } = get();
                if (studyHistory.length === 0) return 0;

                const sortedHistory = [...studyHistory].sort((a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                );

                let streak = 0;
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                for (let i = 0; i < sortedHistory.length; i++) {
                    const studyDate = new Date(sortedHistory[i].date);
                    studyDate.setHours(0, 0, 0, 0);

                    const expectedDate = new Date(today);
                    expectedDate.setDate(expectedDate.getDate() - i);

                    if (studyDate.getTime() === expectedDate.getTime()) {
                        streak++;
                    } else if (i === 0 && studyDate.getTime() === new Date(today.getTime() - 86400000).getTime()) {
                        // Yesterday counts for streak continuation
                        streak++;
                    } else {
                        break;
                    }
                }
                return streak;
            },
            getStudyCalendar: (days) => {
                const { studyHistory } = get();
                const calendar: StudyDay[] = [];
                const today = new Date();

                for (let i = days - 1; i >= 0; i--) {
                    const date = new Date(today);
                    date.setDate(date.getDate() - i);
                    const dateStr = date.toISOString().split('T')[0];
                    const existing = studyHistory.find(d => d.date === dateStr);
                    calendar.push(existing || {
                        date: dateStr,
                        newWords: 0,
                        reviews: 0,
                        xpEarned: 0,
                        studyMinutes: 0,
                    });
                }
                return calendar;
            },

            // Achievements
            unlockedAchievements: [],
            checkAchievements: () => {
                const { stats, unlockedAchievements } = get();
                const newlyUnlocked: string[] = [];
                const streak = get().getStudyStreak();

                ACHIEVEMENTS.forEach(achievement => {
                    if (unlockedAchievements.includes(achievement.id)) return;

                    let shouldUnlock = false;
                    switch (achievement.type) {
                        case 'streak':
                            shouldUnlock = streak >= achievement.requirement;
                            break;
                        case 'words':
                            shouldUnlock = stats.totalWordsLearned >= achievement.requirement;
                            break;
                        case 'reviews':
                            shouldUnlock = stats.totalReviews >= achievement.requirement;
                            break;
                        case 'xp':
                            shouldUnlock = stats.totalXP >= achievement.requirement;
                            break;
                        case 'level':
                            shouldUnlock = stats.level >= achievement.requirement;
                            break;
                        case 'listening':
                            shouldUnlock = stats.listeningSessions >= achievement.requirement;
                            break;
                    }

                    if (shouldUnlock) {
                        newlyUnlocked.push(achievement.id);
                    }
                });

                if (newlyUnlocked.length > 0) {
                    set({
                        unlockedAchievements: [...unlockedAchievements, ...newlyUnlocked],
                    });
                }

                return newlyUnlocked;
            },

            // Search & Filter
            searchQuery: '',
            setSearchQuery: (query) => set({ searchQuery: query }),
            filteredVocabulary: () => {
                const { vocabulary, searchQuery } = get();
                if (!searchQuery) return vocabulary;
                const q = searchQuery.toLowerCase();
                return vocabulary.filter((v) =>
                    v.character.includes(q) || v.pinyin.toLowerCase().includes(q) ||
                    v.meaning.toLowerCase().includes(q) || v.meaningEn.toLowerCase().includes(q)
                );
            },

            // Streak
            lastStudyDate: null,
            checkAndUpdateStreak: () => {
                const { stats, lastStudyDate } = get();
                if (!lastStudyDate) return;
                const today = new Date();
                const lastDate = new Date(lastStudyDate);

                if (isSameDay(lastDate, today)) return;

                if (isYesterday(lastDate, today)) {
                    set({
                        stats: { ...stats, currentStreak: stats.currentStreak + 1, longestStreak: Math.max(stats.longestStreak, stats.currentStreak + 1), todayNewWords: 0, todayReviews: 0 }
                    });
                } else {
                    set({ stats: { ...stats, currentStreak: 1, todayNewWords: 0, todayReviews: 0 } });
                }
            },

            // Settings
            settings: initialSettings,
            updateSettings: (newSettings) => {
                const { settings } = get();
                set({ settings: { ...settings, ...newSettings } });
            },

            // Reset
            resetProgress: () => {
                set({
                    cardProgress: {},
                    stats: initialStats,
                    lastStudyDate: null,
                    sessionCards: [],
                    currentCardIndex: 0,
                    studyHistory: [],
                    unlockedAchievements: [],
                });
            },
        }),
        {
            name: 'hsk3-app-storage',
            version: 3,
            partialize: (state): PersistedState => ({
                cardProgress: state.cardProgress,
                stats: state.stats,
                lastStudyDate: state.lastStudyDate,
                settings: state.settings,
                selectedHskLevels: state.selectedHskLevels,
                dailyGoal: state.dailyGoal,
                studyHistory: state.studyHistory,
                unlockedAchievements: state.unlockedAchievements,
            }),
            migrate: (persistedState: unknown, version: number): PersistedState => {
                const state = persistedState as Partial<PersistedState>;
                if (version < 3) {
                    return {
                        cardProgress: state.cardProgress || {},
                        stats: {
                            ...initialStats,
                            ...(state.stats || {}),
                            totalXP: (state.stats as any)?.totalXP || 0,
                            level: (state.stats as any)?.level || 1,
                            listeningSessions: 0,
                            listeningAccuracy: 0,
                        },
                        lastStudyDate: state.lastStudyDate || null,
                        settings: state.settings || initialSettings,
                        selectedHskLevels: state.selectedHskLevels || [1, 2, 3],
                        dailyGoal: initialDailyGoal,
                        studyHistory: [],
                        unlockedAchievements: [],
                    };
                }
                return state as PersistedState;
            },
        }
    )
);
