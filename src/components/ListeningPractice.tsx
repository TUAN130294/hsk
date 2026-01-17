import { useState, useCallback } from 'react';
import { Volume2, Check, X, ArrowRight, RotateCcw, Home, Zap, Eye } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { Vocabulary } from '../types';
import { VocabDetailPopup } from './VocabDetailPopup';

type ListeningState = 'listening' | 'answered' | 'complete';

export function ListeningPractice() {
    const { vocabulary, setCurrentView, updateCardProgress, selectedHskLevels } = useAppStore();
    const [showVocabPopup, setShowVocabPopup] = useState(false);

    // Get vocabulary filtered by selected HSK levels
    const filteredVocab = vocabulary.filter(v => selectedHskLevels.includes(v.hskLevel));

    const [currentIndex, setCurrentIndex] = useState(0);
    const [state, setState] = useState<ListeningState>('listening');
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [score, setScore] = useState({ correct: 0, total: 0 });
    const [sessionCards, setSessionCards] = useState<Vocabulary[]>(() => {
        // Shuffle and take 10 cards
        return [...filteredVocab].sort(() => Math.random() - 0.5).slice(0, 10);
    });

    const currentVocab = sessionCards[currentIndex];

    const generateOptions = useCallback((correct: Vocabulary): string[] => {
        const options = [correct.meaning];
        const others = filteredVocab.filter(v => v.id !== correct.id);
        const shuffled = [...others].sort(() => Math.random() - 0.5);

        for (const other of shuffled) {
            if (options.length >= 4) break;
            if (!options.includes(other.meaning)) {
                options.push(other.meaning);
            }
        }

        return options.sort(() => Math.random() - 0.5);
    }, [filteredVocab]);

    const [options, setOptions] = useState<string[]>(() =>
        currentVocab ? generateOptions(currentVocab) : []
    );

    const playAudio = useCallback((text: string, rate: number = 0.8) => {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = rate;
        speechSynthesis.speak(utterance);
    }, []);

    const handleAnswer = (answer: string) => {
        if (state !== 'listening') return;

        const isCorrect = answer === currentVocab.meaning;
        setSelectedAnswer(answer);
        setState('answered');

        if (isCorrect) {
            setScore(prev => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
            updateCardProgress(currentVocab.id, 4);
        } else {
            setScore(prev => ({ ...prev, total: prev.total + 1 }));
            updateCardProgress(currentVocab.id, 2);
        }
    };

    const handleNext = () => {
        if (currentIndex >= sessionCards.length - 1) {
            setState('complete');
            return;
        }

        const nextIndex = currentIndex + 1;
        setCurrentIndex(nextIndex);
        setState('listening');
        setSelectedAnswer(null);
        setOptions(generateOptions(sessionCards[nextIndex]));

        // Auto play next word
        setTimeout(() => {
            playAudio(sessionCards[nextIndex].character);
        }, 300);
    };

    const handleRestart = () => {
        const newCards = [...filteredVocab].sort(() => Math.random() - 0.5).slice(0, 10);
        setSessionCards(newCards);
        setCurrentIndex(0);
        setState('listening');
        setSelectedAnswer(null);
        setScore({ correct: 0, total: 0 });
        setOptions(generateOptions(newCards[0]));

        setTimeout(() => {
            playAudio(newCards[0].character);
        }, 300);
    };

    if (!currentVocab) {
        return (
            <div className="container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <p>Không có từ vựng để luyện nghe. Vui lòng chọn cấp HSK trong cài đặt.</p>
                <button className="btn btn-primary" onClick={() => setCurrentView('dashboard')}>
                    <Home size={18} /> Về trang chủ
                </button>
            </div>
        );
    }

    if (state === 'complete') {
        const accuracy = Math.round((score.correct / score.total) * 100);
        const xpEarned = score.correct * 5 + (accuracy === 100 ? 50 : 0);

        return (
            <div className="container" style={{ padding: '2rem 1rem' }}>
                <div className="card" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
                    <div style={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: accuracy >= 80 ? 'linear-gradient(135deg, #22c55e, #16a34a)' : 'linear-gradient(135deg, #f59e0b, #d97706)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        fontSize: '2rem'
                    }}>
                        {accuracy >= 80 ? '🎉' : '💪'}
                    </div>

                    <h2 style={{ marginBottom: '0.5rem' }}>Hoàn thành luyện nghe!</h2>
                    <p style={{ color: 'var(--gray-400)', marginBottom: '1.5rem' }}>
                        Bạn đã hoàn thành {score.total} câu hỏi
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div>
                            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#22c55e' }}>{score.correct}</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Đúng</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '2rem', fontWeight: 700, color: accuracy >= 80 ? '#22c55e' : '#f59e0b' }}>{accuracy}%</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Chính xác</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#fbbf24' }}>+{xpEarned}</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>XP</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setCurrentView('dashboard')}>
                            <Home size={18} /> Trang chủ
                        </button>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleRestart}>
                            <RotateCcw size={18} /> Luyện tiếp
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <button className="btn btn-secondary btn-icon" onClick={() => setCurrentView('dashboard')}>
                    <Home size={20} />
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ color: 'var(--gray-400)' }}>{currentIndex + 1}/{sessionCards.length}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22c55e' }}>
                        <Check size={16} /> {score.correct}
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar" style={{ marginBottom: '2rem', height: '6px' }}>
                <div
                    className="progress-bar-fill"
                    style={{ width: `${((currentIndex + 1) / sessionCards.length) * 100}%` }}
                />
            </div>

            {/* Main Card */}
            <div className="card" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <div style={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease'
                }}
                    onClick={() => playAudio(currentVocab.character)}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <Volume2 size={48} color="white" />
                </div>

                <p style={{ color: 'var(--gray-400)', marginBottom: '1rem' }}>
                    Nhấn để nghe từ và chọn nghĩa đúng
                </p>

                {state === 'answered' && (
                    <div style={{ marginBottom: '1rem' }}>
                        <div
                            className="hanzi hanzi-large clickable"
                            style={{ marginBottom: '0.5rem', cursor: 'pointer' }}
                            onClick={() => setShowVocabPopup(true)}
                            title="Nhấn để xem chi tiết"
                        >
                            {currentVocab.character}
                        </div>
                        <div className="pinyin">{currentVocab.pinyin}</div>
                        <button
                            className="btn btn-secondary"
                            style={{ marginTop: '0.75rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                            onClick={() => setShowVocabPopup(true)}
                        >
                            <Eye size={16} /> Xem chiết tự & bộ thủ
                        </button>
                    </div>
                )}

                {/* Speed Controls */}
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <button
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                        onClick={() => playAudio(currentVocab.character, 0.5)}
                    >
                        0.5x
                    </button>
                    <button
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                        onClick={() => playAudio(currentVocab.character, 0.8)}
                    >
                        <Volume2 size={16} /> Phát lại
                    </button>
                    <button
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                        onClick={() => playAudio(currentVocab.character, 1)}
                    >
                        1x
                    </button>
                </div>

                {/* Answer Options */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                    {options.map((option, index) => {
                        const isCorrect = option === currentVocab.meaning;
                        const isSelected = option === selectedAnswer;

                        let bgColor = 'rgba(255,255,255,0.05)';
                        let borderColor = 'rgba(255,255,255,0.1)';

                        if (state === 'answered') {
                            if (isCorrect) {
                                bgColor = 'rgba(34, 197, 94, 0.2)';
                                borderColor = '#22c55e';
                            } else if (isSelected) {
                                bgColor = 'rgba(239, 68, 68, 0.2)';
                                borderColor = '#ef4444';
                            }
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => handleAnswer(option)}
                                disabled={state !== 'listening'}
                                style={{
                                    padding: '1rem',
                                    background: bgColor,
                                    border: `2px solid ${borderColor}`,
                                    borderRadius: 'var(--radius-lg)',
                                    color: 'var(--gray-100)',
                                    cursor: state === 'listening' ? 'pointer' : 'default',
                                    transition: 'all 0.2s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    fontSize: '1rem'
                                }}
                            >
                                {state === 'answered' && isCorrect && <Check size={18} color="#22c55e" />}
                                {state === 'answered' && isSelected && !isCorrect && <X size={18} color="#ef4444" />}
                                {option}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Next Button */}
            {state === 'answered' && (
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleNext}>
                    {currentIndex >= sessionCards.length - 1 ? (
                        <>
                            <Zap size={18} /> Xem kết quả
                        </>
                    ) : (
                        <>
                            <ArrowRight size={18} /> Tiếp theo
                        </>
                    )}
                </button>
            )}

            {/* Vocabulary Detail Popup */}
            {showVocabPopup && currentVocab && (
                <VocabDetailPopup
                    vocab={currentVocab}
                    onClose={() => setShowVocabPopup(false)}
                />
            )}
        </div>
    );
}
