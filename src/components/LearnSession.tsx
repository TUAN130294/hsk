import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, RotateCcw } from 'lucide-react';
import { Flashcard } from './Flashcard';
import { useAppStore } from '../store/useAppStore';
import type { DifficultyRating } from '../types';

interface LearnSessionProps {
    mode: 'learn' | 'review';
}

export function LearnSession({ mode }: LearnSessionProps) {
    const { sessionCards, currentCardIndex, setCurrentCardIndex, isFlipped, setIsFlipped, updateCardProgress, setCurrentView } = useAppStore();
    const [completed, setCompleted] = useState(false);
    const [justFlipped, setJustFlipped] = useState(false);

    const currentCard = sessionCards[currentCardIndex];
    const progress = sessionCards.length > 0 ? ((currentCardIndex + 1) / sessionCards.length) * 100 : 0;

    const handleRating = (rating: DifficultyRating) => {
        if (!currentCard) return;
        updateCardProgress(currentCard.id, rating);
        if (currentCardIndex < sessionCards.length - 1) {
            setJustFlipped(true);
            setTimeout(() => {
                setCurrentCardIndex(currentCardIndex + 1);
                setIsFlipped(false);
                setJustFlipped(false);
            }, 300);
        } else {
            setCompleted(true);
        }
    };

    const handlePrevious = () => {
        if (currentCardIndex > 0) {
            setCurrentCardIndex(currentCardIndex - 1);
            setIsFlipped(false);
        }
    };

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    if (sessionCards.length === 0 || !currentCard) {
        return (
            <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="empty-state animate-fade-in">
                    <div className="empty-state-icon">📭</div>
                    <h2 className="empty-state-title">Chưa có từ vựng</h2>
                    <p className="empty-state-text">{mode === 'learn' ? 'Bạn đã học hết tất cả từ vựng hiện có!' : 'Không có từ nào cần ôn tập vào lúc này.'}</p>
                    <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => setCurrentView('dashboard')}>
                        Quay lại trang chủ
                    </button>
                </div>
            </div>
        );
    }

    if (completed) {
        return (
            <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="card animate-fade-in" style={{ maxWidth: 500, width: '100%', padding: '3rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '5rem', marginBottom: '1.5rem', animation: 'pulse 2s infinite' }}>🎉</div>
                    <h2 style={{ marginBottom: '0.5rem' }}>Tuyệt vời!</h2>
                    <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
                        Bạn đã hoàn thành phiên {mode === 'learn' ? 'học' : 'ôn tập'} với <strong>{sessionCards.length}</strong> từ.
                    </p>

                    <div className="stats-grid grid-cols-2" style={{ marginBottom: '2rem' }}>
                        <div className="stat-card">
                            <div className="stat-value">{sessionCards.length}</div>
                            <div className="stat-label">Tổng số từ</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value" style={{ color: 'var(--success-400)' }}><CheckCircle size={32} /></div>
                            <div className="stat-label">Hoàn thành</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <button className="btn btn-secondary" onClick={() => setCurrentView('dashboard')}>
                            Về trang chủ
                        </button>
                        <button className="btn btn-primary" onClick={() => setCurrentView('quiz')}>
                            Làm bài kiểm tra
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
            {/* Header Progress */}
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{mode === 'learn' ? '📚 Học từ mới' : '🔄 Ôn tập SRS'}</h2>
                        <span className="badge badge-primary">HSK {currentCard.hskLevel || 3}</span>
                    </div>
                    <span style={{ color: 'var(--gray-400)', fontWeight: 500, fontFamily: 'monospace' }}>
                        {currentCardIndex + 1} / {sessionCards.length}
                    </span>
                </div>
                <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                </div>
            </div>

            {/* Flashcard Area */}
            <div style={{ marginBottom: '2rem', opacity: justFlipped ? 0 : 1, transition: 'opacity 0.2s' }}>
                <Flashcard vocab={currentCard} isFlipped={isFlipped} onFlip={handleFlip} />
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                <button
                    className="btn btn-secondary btn-icon"
                    onClick={handlePrevious}
                    disabled={currentCardIndex === 0}
                    title="Từ trước"
                >
                    <ChevronLeft size={24} />
                </button>

                <button
                    className="btn btn-secondary btn-icon"
                    onClick={handleFlip}
                    style={{ width: 64, height: 64, background: 'rgba(59, 130, 246, 0.1)', borderColor: 'var(--primary-glow)' }}
                    title="Lật thẻ"
                >
                    <RotateCcw size={28} color="var(--primary-400)" />
                </button>

                <button
                    className="btn btn-secondary btn-icon"
                    onClick={() => handleRating(3)}
                    title="Tiếp theo (Bình thường)"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Difficulty Rating (Only separate visible when flipped) */}
            <div style={{
                opacity: isFlipped ? 1 : 0,
                transform: isFlipped ? 'translateY(0)' : 'translateY(10px)',
                transition: 'all 0.3s',
                pointerEvents: isFlipped ? 'auto' : 'none'
            }}>
                <div className="difficulty-buttons">
                    <button className="difficulty-btn hard" onClick={() => handleRating(1)}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>😰</div>
                        Khó nhớ
                    </button>
                    <button className="difficulty-btn medium" onClick={() => handleRating(3)}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>🤔</div>
                        Tạm ổn
                    </button>
                    <button className="difficulty-btn easy" onClick={() => handleRating(5)}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>😃</div>
                        Dễ quá
                    </button>
                </div>
            </div>
        </div>
    );
}
