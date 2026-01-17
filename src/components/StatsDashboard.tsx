import { Home, TrendingUp, Target, Flame, BookOpen, BarChart3, Calendar } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { StreakCalendar } from './StreakCalendar';

export function StatsDashboard() {
    const {
        stats,
        vocabulary,
        cardProgress,
        setCurrentView,
        getStudyStreak,
        getStudyCalendar,
        getWeakCards,
        selectedHskLevels
    } = useAppStore();

    const streak = getStudyStreak();
    const calendar = getStudyCalendar(30);
    const weakCards = getWeakCards();

    // Calculate stats
    const totalCards = vocabulary.length;
    const learnedCards = Object.values(cardProgress).filter(p => p.status === 'learned' || p.status === 'mastered').length;
    const masteredCards = Object.values(cardProgress).filter(p => p.status === 'mastered').length;
    const learningCards = Object.values(cardProgress).filter(p => p.status === 'learning').length;
    const newCards = totalCards - Object.keys(cardProgress).length;

    // Calculate overall accuracy
    const progressValues = Object.values(cardProgress);
    const totalCorrect = progressValues.reduce((sum, p) => sum + p.correctCount, 0);
    const totalIncorrect = progressValues.reduce((sum, p) => sum + p.incorrectCount, 0);
    const overallAccuracy = totalCorrect + totalIncorrect > 0
        ? Math.round((totalCorrect / (totalCorrect + totalIncorrect)) * 100)
        : 0;

    // Calculate weekly stats
    const last7Days = calendar.slice(-7);
    const weeklyNewWords = last7Days.reduce((sum, d) => sum + d.newWords, 0);
    const weeklyReviews = last7Days.reduce((sum, d) => sum + d.reviews, 0);
    const weeklyXP = last7Days.reduce((sum, d) => sum + d.xpEarned, 0);
    const activeDays = last7Days.filter(d => d.reviews > 0 || d.newWords > 0).length;

    // Predict mastery date
    const avgWordsPerDay = weeklyNewWords / 7;
    const remainingWords = totalCards - learnedCards;
    const daysToComplete = avgWordsPerDay > 0 ? Math.ceil(remainingWords / avgWordsPerDay) : null;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <button className="btn btn-secondary btn-icon" onClick={() => setCurrentView('dashboard')}>
                    <Home size={20} />
                </button>
                <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BarChart3 size={24} color="var(--primary-400)" /> Thống kê chi tiết
                </h2>
                <div style={{ width: 40 }} />
            </div>

            {/* Level Info */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        color: '#1f2937'
                    }}>
                        {stats.level}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                            {stats.totalXP.toLocaleString()} XP
                        </div>
                        <div style={{ color: 'var(--gray-400)' }}>
                            Cấp độ {stats.level} • {selectedHskLevels.sort().map(l => `HSK ${l}`).join(', ')}
                        </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                            <Flame size={24} color="#f97316" />
                            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f97316' }}>{streak}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Ngày streak</div>
                    </div>
                </div>
            </div>

            {/* Overview Stats */}
            <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: 'var(--success-400)' }}>{learnedCards}</div>
                    <div className="stat-label">Đã học</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: '#22c55e' }}>{masteredCards}</div>
                    <div className="stat-label">Thành thạo</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: '#f59e0b' }}>{learningCards}</div>
                    <div className="stat-label">Đang học</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{newCards}</div>
                    <div className="stat-label">Chưa học</div>
                </div>
            </div>

            {/* Weekly Summary */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={20} color="var(--primary-400)" /> Tuần này
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#22c55e' }}>{weeklyNewWords}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Từ mới</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-400)' }}>{weeklyReviews}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Lượt ôn</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fbbf24' }}>+{weeklyXP}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>XP</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#8b5cf6' }}>{activeDays}/7</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Ngày học</div>
                    </div>
                </div>
            </div>

            {/* Accuracy & Performance */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Target size={20} color="var(--primary-400)" /> Hiệu suất
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--gray-400)' }}>Độ chính xác</span>
                            <span style={{ fontWeight: 600, color: overallAccuracy >= 80 ? '#22c55e' : '#f59e0b' }}>
                                {overallAccuracy}%
                            </span>
                        </div>
                        <div className="progress-bar" style={{ height: '8px' }}>
                            <div
                                className="progress-bar-fill"
                                style={{
                                    width: `${overallAccuracy}%`,
                                    background: overallAccuracy >= 80 ? '#22c55e' : '#f59e0b'
                                }}
                            />
                        </div>
                    </div>

                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--gray-400)' }}>Tiến độ tổng</span>
                            <span style={{ fontWeight: 600, color: 'var(--primary-400)' }}>
                                {Math.round((learnedCards / totalCards) * 100)}%
                            </span>
                        </div>
                        <div className="progress-bar" style={{ height: '8px' }}>
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${(learnedCards / totalCards) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--gray-400)' }}>Tổng lượt ôn tập</span>
                        <span style={{ fontWeight: 600 }}>{stats.totalReviews.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                        <span style={{ color: 'var(--gray-400)' }}>Từ cần cải thiện</span>
                        <span style={{ fontWeight: 600, color: weakCards.length > 0 ? '#ef4444' : '#22c55e' }}>
                            {weakCards.length}
                        </span>
                    </div>
                    {daysToComplete && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                            <span style={{ color: 'var(--gray-400)' }}>Dự kiến hoàn thành</span>
                            <span style={{ fontWeight: 600, color: '#8b5cf6' }}>~{daysToComplete} ngày</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Extended Calendar */}
            <StreakCalendar days={56} />

            {/* All Time Stats */}
            <div className="card">
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={20} color="var(--primary-400)" /> Tổng quan
                </h3>

                <div style={{ display: 'grid', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <BookOpen size={16} /> Tổng từ đã học
                        </span>
                        <span style={{ fontWeight: 600 }}>{stats.totalWordsLearned}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Flame size={16} /> Streak dài nhất
                        </span>
                        <span style={{ fontWeight: 600 }}>{stats.longestStreak} ngày</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Target size={16} /> Phiên nghe
                        </span>
                        <span style={{ fontWeight: 600 }}>{stats.listeningSessions}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
