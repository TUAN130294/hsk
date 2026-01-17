import { Trophy, Star, Target, Flame } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { xpForNextLevel } from '../types';

export function DailyGoalsCard() {
    const { stats, dailyGoal, getDailyProgress, getStudyStreak } = useAppStore();
    const { newWords, reviews, goalsMet } = getDailyProgress();
    const streak = getStudyStreak();
    const xpProgress = xpForNextLevel(stats.totalXP);

    const newWordsPercent = Math.min(100, Math.round((newWords / dailyGoal.newWordsTarget) * 100));
    const reviewsPercent = Math.min(100, Math.round((reviews / dailyGoal.reviewsTarget) * 100));

    return (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
            {/* XP and Level Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '1.25rem',
                        color: '#1f2937'
                    }}>
                        {stats.level}
                    </div>
                    <div>
                        <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Cấp độ {stats.level}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                            {stats.totalXP.toLocaleString()} XP tổng
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Flame size={20} color="#f97316" />
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f97316' }}>{streak}</span>
                </div>
            </div>

            {/* XP Progress Bar */}
            <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--gray-400)' }}>XP đến cấp {stats.level + 1}</span>
                    <span style={{ color: '#fbbf24' }}>{xpProgress.current}/{xpProgress.needed}</span>
                </div>
                <div className="progress-bar" style={{ height: '8px' }}>
                    <div
                        className="progress-bar-fill"
                        style={{
                            width: `${xpProgress.progress}%`,
                            background: 'linear-gradient(90deg, #fbbf24, #f59e0b)'
                        }}
                    />
                </div>
            </div>

            {/* Daily Goals */}
            <h4 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Target size={18} color="var(--primary-400)" />
                Mục tiêu hôm nay
                {goalsMet && (
                    <span style={{
                        background: 'rgba(34, 197, 94, 0.2)',
                        color: '#22c55e',
                        padding: '0.125rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.7rem',
                        fontWeight: 600
                    }}>
                        ✓ Hoàn thành
                    </span>
                )}
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* New Words Goal */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Star size={14} color="#22c55e" />
                            Từ mới
                        </span>
                        <span style={{ color: newWords >= dailyGoal.newWordsTarget ? '#22c55e' : 'var(--gray-300)' }}>
                            {newWords}/{dailyGoal.newWordsTarget}
                        </span>
                    </div>
                    <div className="progress-bar" style={{ height: '6px' }}>
                        <div
                            className="progress-bar-fill"
                            style={{
                                width: `${newWordsPercent}%`,
                                background: newWords >= dailyGoal.newWordsTarget
                                    ? 'linear-gradient(90deg, #22c55e, #16a34a)'
                                    : 'linear-gradient(90deg, var(--primary-500), var(--primary-600))'
                            }}
                        />
                    </div>
                </div>

                {/* Reviews Goal */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Trophy size={14} color="#f59e0b" />
                            Lượt ôn tập
                        </span>
                        <span style={{ color: reviews >= dailyGoal.reviewsTarget ? '#22c55e' : 'var(--gray-300)' }}>
                            {reviews}/{dailyGoal.reviewsTarget}
                        </span>
                    </div>
                    <div className="progress-bar" style={{ height: '6px' }}>
                        <div
                            className="progress-bar-fill"
                            style={{
                                width: `${reviewsPercent}%`,
                                background: reviews >= dailyGoal.reviewsTarget
                                    ? 'linear-gradient(90deg, #22c55e, #16a34a)'
                                    : 'linear-gradient(90deg, #f59e0b, #d97706)'
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
