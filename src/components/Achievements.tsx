import { Home, Lock, Trophy } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { ACHIEVEMENTS } from '../types';

export function Achievements() {
    const { unlockedAchievements, stats, setCurrentView, getStudyStreak } = useAppStore();
    const streak = getStudyStreak();

    const getProgress = (achievement: typeof ACHIEVEMENTS[number]): { current: number; percent: number } => {
        let current = 0;
        switch (achievement.type) {
            case 'streak':
                current = streak;
                break;
            case 'words':
                current = stats.totalWordsLearned;
                break;
            case 'reviews':
                current = stats.totalReviews;
                break;
            case 'xp':
                current = stats.totalXP;
                break;
            case 'level':
                current = stats.level;
                break;
            case 'listening':
                current = stats.listeningSessions;
                break;
        }
        const percent = Math.min(100, Math.round((current / achievement.requirement) * 100));
        return { current, percent };
    };

    const unlockedCount = unlockedAchievements.length;
    const totalCount = ACHIEVEMENTS.length;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <button className="btn btn-secondary btn-icon" onClick={() => setCurrentView('dashboard')}>
                    <Home size={20} />
                </button>
                <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Trophy size={24} color="#fbbf24" /> Thành tích
                </h2>
                <div style={{ width: 40 }} />
            </div>

            {/* Summary */}
            <div className="card" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🏆</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                    {unlockedCount}/{totalCount}
                </div>
                <div style={{ color: 'var(--gray-400)' }}>Thành tích đã mở khóa</div>

                <div className="progress-bar" style={{ marginTop: '1rem', height: '8px' }}>
                    <div
                        className="progress-bar-fill"
                        style={{
                            width: `${(unlockedCount / totalCount) * 100}%`,
                            background: 'linear-gradient(90deg, #fbbf24, #f59e0b)'
                        }}
                    />
                </div>
            </div>

            {/* Achievements Grid */}
            <div style={{ display: 'grid', gap: '1rem' }}>
                {ACHIEVEMENTS.map((achievement) => {
                    const isUnlocked = unlockedAchievements.includes(achievement.id);
                    const { current, percent } = getProgress(achievement);

                    return (
                        <div
                            key={achievement.id}
                            className="card"
                            style={{
                                opacity: isUnlocked ? 1 : 0.7,
                                border: isUnlocked ? '1px solid rgba(251, 191, 36, 0.3)' : undefined,
                                background: isUnlocked ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.05))' : undefined
                            }}
                        >
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    width: 56,
                                    height: 56,
                                    borderRadius: '50%',
                                    background: isUnlocked
                                        ? 'linear-gradient(135deg, #fbbf24, #f59e0b)'
                                        : 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.75rem',
                                    flexShrink: 0
                                }}>
                                    {isUnlocked ? achievement.icon : <Lock size={24} color="var(--gray-500)" />}
                                </div>

                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                                        <h4 style={{ margin: 0, color: isUnlocked ? '#fbbf24' : 'var(--gray-300)' }}>
                                            {achievement.name}
                                        </h4>
                                        {isUnlocked && (
                                            <span style={{
                                                background: 'rgba(34, 197, 94, 0.2)',
                                                color: '#22c55e',
                                                padding: '0.125rem 0.5rem',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: '0.7rem',
                                                fontWeight: 600
                                            }}>
                                                ✓ Đã mở
                                            </span>
                                        )}
                                    </div>

                                    <p style={{ margin: '0 0 0.75rem', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                                        {achievement.description}
                                    </p>

                                    {!isUnlocked && (
                                        <>
                                            <div style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                fontSize: '0.75rem',
                                                marginBottom: '0.25rem'
                                            }}>
                                                <span style={{ color: 'var(--gray-400)' }}>Tiến độ</span>
                                                <span style={{ color: 'var(--gray-300)' }}>
                                                    {current}/{achievement.requirement}
                                                </span>
                                            </div>
                                            <div className="progress-bar" style={{ height: '4px' }}>
                                                <div
                                                    className="progress-bar-fill"
                                                    style={{
                                                        width: `${percent}%`,
                                                        background: 'var(--primary-500)'
                                                    }}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
