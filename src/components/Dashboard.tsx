import { Flame, Target, BookCheck, Clock, TrendingUp, Zap, Award, Headphones } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { StreakCalendar } from './StreakCalendar';
import { DailyGoalsCard } from './DailyGoalsCard';

export function Dashboard() {
    const { stats, vocabulary, cardProgress, setCurrentView, setSessionCards, getCardsForReview, getNewCards, getWeakCards, selectedHskLevels } = useAppStore();

    const learnedCount = Object.values(cardProgress).filter(p => p.status === 'learned' || p.status === 'mastered').length;
    const masteredCount = Object.values(cardProgress).filter(p => p.status === 'mastered').length;
    const reviewDue = getCardsForReview().length;
    const weakCardsCount = getWeakCards().length;
    const progressPercent = Math.round((learnedCount / vocabulary.length) * 100);

    const handleStartLearning = () => {
        const newCards = getNewCards(10);
        if (newCards.length > 0) {
            setSessionCards(newCards);
            setCurrentView('learn');
        }
    };

    const handleStartReview = () => {
        const reviewCards = getCardsForReview();
        if (reviewCards.length > 0) {
            setSessionCards(reviewCards);
            setCurrentView('review');
        }
    };

    const handlePracticeWeak = () => {
        const weakCards = getWeakCards();
        if (weakCards.length > 0) {
            setSessionCards(weakCards.slice(0, 20));
            setCurrentView('review');
        }
    };

    return (
        <div className="container animate-fade-in">
            <div className="page-header">
                <h1>
                    Chào mừng đến với <span className="text-gradient">HSK Master</span>
                </h1>
                <p>Học từ vựng HSK 1-3 với phương pháp bộ thủ</p>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}>
                    {selectedHskLevels.sort().map(level => (
                        <span key={level} className="badge badge-primary">HSK {level}</span>
                    ))}
                    <span style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>({vocabulary.length} từ)</span>
                </div>
            </div>

            {/* Daily Goals and XP Card */}
            <div className="daily-goals-section" style={{ marginBottom: '2rem' }}>
                <DailyGoalsCard />
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-value">{learnedCount}/{vocabulary.length}</div>
                    <div className="stat-label">Từ đã học</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: masteredCount > 0 ? 'var(--success-400)' : undefined }}>{masteredCount}</div>
                    <div className="stat-label">Thành thạo</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: reviewDue > 0 ? 'var(--warning-400)' : undefined }}>{reviewDue}</div>
                    <div className="stat-label">Cần ôn tập</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value" style={{ color: weakCardsCount > 0 ? 'var(--danger-400)' : undefined }}>{weakCardsCount}</div>
                    <div className="stat-label">Từ yếu</div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--gray-100)' }}>Tiến độ học tập</span>
                    <span style={{ color: 'var(--primary-400)', fontWeight: 700 }}>{progressPercent}%</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                </div>
            </div>

            {/* Streak Calendar */}
            <div style={{ marginBottom: '2rem' }}>
                <StreakCalendar />
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-2" style={{ marginBottom: '2rem' }}>
                <div className="card card-hover" style={{ cursor: 'pointer' }} onClick={handleStartLearning}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-500), var(--primary-600))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px var(--primary-glow)' }}>
                            <BookCheck size={28} color="white" />
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '0.25rem' }}>Học từ mới</h3>
                            <p style={{ fontSize: '0.875rem', margin: 0 }}>{vocabulary.length - Object.keys(cardProgress).length} từ có thể học</p>
                        </div>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                        <Zap size={18} /> Bắt đầu học
                    </button>
                </div>

                <div className="card card-hover" style={{ cursor: 'pointer' }} onClick={handleStartReview}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, var(--warning-500), #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px var(--warning-glow)' }}>
                            <Target size={28} color="white" />
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '0.25rem' }}>Ôn tập SRS</h3>
                            <p style={{ fontSize: '0.875rem', margin: 0 }}>{reviewDue} từ cần ôn hôm nay</p>
                        </div>
                    </div>
                    <button className="btn btn-secondary" style={{ width: '100%' }} disabled={reviewDue === 0}>
                        <Clock size={18} /> {reviewDue > 0 ? 'Bắt đầu ôn' : 'Không có từ cần ôn'}
                    </button>
                </div>
            </div>

            {/* Secondary Actions */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
                <div
                    className="card card-hover"
                    style={{ cursor: 'pointer', padding: '1.25rem' }}
                    onClick={() => setCurrentView('listening')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 10px rgba(139, 92, 246, 0.4)'
                        }}>
                            <Headphones size={24} color="white" />
                        </div>
                        <div>
                            <h4 style={{ margin: 0, fontSize: '1rem' }}>Luyện nghe</h4>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-400)' }}>Nghe và nhận diện</p>
                        </div>
                    </div>
                </div>

                <div
                    className="card card-hover"
                    style={{ cursor: weakCardsCount > 0 ? 'pointer' : 'default', padding: '1.25rem', opacity: weakCardsCount > 0 ? 1 : 0.6 }}
                    onClick={weakCardsCount > 0 ? handlePracticeWeak : undefined}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 10px var(--accent-glow)'
                        }}>
                            <Flame size={24} color="white" />
                        </div>
                        <div>
                            <h4 style={{ margin: 0, fontSize: '1rem' }}>Từ yếu</h4>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-400)' }}>{weakCardsCount} từ cần luyện</p>
                        </div>
                    </div>
                </div>

                <div
                    className="card card-hover"
                    style={{ cursor: 'pointer', padding: '1.25rem' }}
                    onClick={() => setCurrentView('achievements')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 10px var(--warning-glow)'
                        }}>
                            <Award size={24} color="white" />
                        </div>
                        <div>
                            <h4 style={{ margin: 0, fontSize: '1rem' }}>Thành tích</h4>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-400)' }}>Xem huy hiệu</p>
                        </div>
                    </div>
                </div>

                <div
                    className="card card-hover"
                    style={{ cursor: 'pointer', padding: '1.25rem' }}
                    onClick={() => setCurrentView('stats')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 10px var(--success-glow)'
                        }}>
                            <TrendingUp size={24} color="white" />
                        </div>
                        <div>
                            <h4 style={{ margin: 0, fontSize: '1rem' }}>Thống kê</h4>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-400)' }}>Chi tiết học tập</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={20} color="var(--primary-400)" /> Thống kê hôm nay
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success-400)' }}>{stats.todayNewWords}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Từ mới</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-400)' }}>{stats.todayReviews}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Lượt ôn</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--warning-400)' }}>{stats.totalReviews}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Tổng lượt</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
