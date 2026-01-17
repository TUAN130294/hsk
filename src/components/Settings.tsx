import { useState } from 'react';
import { Settings as SettingsIcon, RotateCcw, Volume2, BookOpen, Target, AlertTriangle, GraduationCap, Languages, Trophy } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function Settings() {
    const { settings, updateSettings, resetProgress, stats, cardProgress, vocabulary, setCurrentView, selectedHskLevels, setSelectedHskLevels, dailyGoal, setDailyGoal } = useAppStore();

    const toggleHskLevel = (level: number) => {
        if (selectedHskLevels.includes(level)) {
            if (selectedHskLevels.length > 1) {
                setSelectedHskLevels(selectedHskLevels.filter(l => l !== level));
            }
        } else {
            setSelectedHskLevels([...selectedHskLevels, level].sort());
        }
    };
    const [showConfirmReset, setShowConfirmReset] = useState(false);

    const handleReset = () => {
        resetProgress();
        setShowConfirmReset(false);
        setCurrentView('dashboard');
    };

    const learnedCount = Object.values(cardProgress).filter(p => p.status === 'learned' || p.status === 'mastered').length;
    const masteredCount = Object.values(cardProgress).filter(p => p.status === 'mastered').length;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <SettingsIcon size={24} color="var(--primary-400)" /> Cài đặt
            </h2>

            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Cài đặt học tập</h3>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--gray-300)' }}>
                        <BookOpen size={18} /> Số từ mới mỗi ngày
                    </label>
                    <input
                        type="range"
                        min="5"
                        max="30"
                        value={settings.dailyNewCards}
                        onChange={(e) => updateSettings({ dailyNewCards: parseInt(e.target.value) })}
                        style={{ width: '100%', accentColor: 'var(--primary-500)' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                        <span>5</span>
                        <span style={{ color: 'var(--primary-400)', fontWeight: 600 }}>{settings.dailyNewCards} từ</span>
                        <span>30</span>
                    </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--gray-300)' }}>
                        <Target size={18} /> Số từ ôn tập tối đa mỗi ngày
                    </label>
                    <input
                        type="range"
                        min="10"
                        max="100"
                        step="10"
                        value={settings.dailyReviewCards}
                        onChange={(e) => updateSettings({ dailyReviewCards: parseInt(e.target.value) })}
                        style={{ width: '100%', accentColor: 'var(--primary-500)' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                        <span>10</span>
                        <span style={{ color: 'var(--primary-400)', fontWeight: 600 }}>{settings.dailyReviewCards} từ</span>
                        <span>100</span>
                    </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', color: 'var(--gray-300)' }}>
                        <input
                            type="checkbox"
                            checked={settings.autoPlayAudio}
                            onChange={(e) => updateSettings({ autoPlayAudio: e.target.checked })}
                            style={{ width: 20, height: 20, accentColor: 'var(--primary-500)' }}
                        />
                        <Volume2 size={18} />
                        <span>Tự động phát âm khi lật thẻ</span>
                    </label>
                </div>

                <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', color: 'var(--gray-300)' }}>
                        <input
                            type="checkbox"
                            checked={settings.showHanViet}
                            onChange={(e) => updateSettings({ showHanViet: e.target.checked })}
                            style={{ width: 20, height: 20, accentColor: 'var(--success-500)' }}
                        />
                        <Languages size={18} color="#22c55e" />
                        <span>Hiển thị Hán-Việt (từ đồng nguyên)</span>
                    </label>
                    <p style={{ marginLeft: '2.75rem', marginTop: '0.25rem', fontSize: '0.75rem', color: 'var(--gray-500)' }}>
                        Giúp người Việt nhớ từ nhanh hơn 30-40%
                    </p>
                </div>
            </div>

            {/* Daily Goals Settings */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Trophy size={20} color="#fbbf24" /> Mục tiêu hàng ngày
                </h3>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--gray-300)' }}>
                        <BookOpen size={18} color="#22c55e" /> Số từ mới mỗi ngày
                    </label>
                    <input
                        type="range"
                        min="5"
                        max="30"
                        value={dailyGoal.newWordsTarget}
                        onChange={(e) => setDailyGoal({ newWordsTarget: parseInt(e.target.value) })}
                        style={{ width: '100%', accentColor: '#22c55e' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                        <span>5</span>
                        <span style={{ color: '#22c55e', fontWeight: 600 }}>{dailyGoal.newWordsTarget} từ</span>
                        <span>30</span>
                    </div>
                </div>

                <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--gray-300)' }}>
                        <Target size={18} color="#f59e0b" /> Số lượt ôn tập mỗi ngày
                    </label>
                    <input
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={dailyGoal.reviewsTarget}
                        onChange={(e) => setDailyGoal({ reviewsTarget: parseInt(e.target.value) })}
                        style={{ width: '100%', accentColor: '#f59e0b' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                        <span>10</span>
                        <span style={{ color: '#f59e0b', fontWeight: 600 }}>{dailyGoal.reviewsTarget} lượt</span>
                        <span>100</span>
                    </div>
                </div>
            </div>

            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <GraduationCap size={20} /> Chọn cấp độ HSK
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--gray-400)', fontSize: '0.9rem' }}>
                    Chọn các cấp độ HSK bạn muốn học. Ít nhất phải chọn một cấp độ.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {[1, 2, 3].map(level => (
                        <button
                            key={level}
                            onClick={() => toggleHskLevel(level)}
                            className="btn"
                            style={{
                                background: selectedHskLevels.includes(level)
                                    ? 'linear-gradient(135deg, var(--primary-500), var(--primary-600))'
                                    : 'var(--dark-surface)',
                                color: selectedHskLevels.includes(level) ? 'white' : 'var(--gray-400)',
                                border: selectedHskLevels.includes(level) ? 'none' : '1px solid var(--dark-border)',
                                minWidth: '100px',
                            }}
                        >
                            HSK {level}
                        </button>
                    ))}
                </div>
                <div style={{ marginTop: '1rem', color: 'var(--gray-400)', fontSize: '0.875rem' }}>
                    Đã chọn: {vocabulary.filter(v => selectedHskLevels.includes(v.hskLevel)).length} từ vựng
                </div>
            </div>

            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Thống kê tổng quan</h3>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-value">{vocabulary.length}</div>
                        <div className="stat-label">Tổng từ vựng</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value" style={{ color: 'var(--primary-400)' }}>{learnedCount}</div>
                        <div className="stat-label">Đã học</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value" style={{ color: 'var(--success-400)' }}>{masteredCount}</div>
                        <div className="stat-label">Thành thạo</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value" style={{ color: 'var(--warning-400)' }}>{stats.currentStreak}</div>
                        <div className="stat-label">Ngày liên tiếp</div>
                    </div>
                </div>
                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'var(--dark-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-100)' }}>{stats.totalReviews}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Tổng lượt ôn tập</div>
                    </div>
                    <div style={{ padding: '1rem', background: 'var(--dark-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-100)' }}>{stats.longestStreak}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Chuỗi dài nhất</div>
                    </div>
                </div>
            </div>

            <div className="card" style={{ borderColor: 'var(--accent-500)', background: 'rgba(239, 68, 68, 0.05)' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--accent-400)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertTriangle size={20} /> Vùng nguy hiểm
                </h3>
                <p style={{ marginBottom: '1rem', color: 'var(--gray-400)', fontSize: '0.9rem' }}>
                    Xóa toàn bộ tiến trình học tập. Hành động này không thể hoàn tác.
                </p>
                {!showConfirmReset ? (
                    <button
                        className="btn"
                        onClick={() => setShowConfirmReset(true)}
                        style={{ background: 'var(--accent-500)', color: 'white' }}
                    >
                        <RotateCcw size={18} /> Xóa tiến trình
                    </button>
                ) : (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span style={{ color: 'var(--accent-400)', fontSize: '0.9rem' }}>Bạn chắc chắn?</span>
                        <button className="btn btn-secondary" onClick={() => setShowConfirmReset(false)}>Hủy</button>
                        <button
                            className="btn"
                            onClick={handleReset}
                            style={{ background: 'var(--accent-500)', color: 'white' }}
                        >
                            Xác nhận xóa
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
