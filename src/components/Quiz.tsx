import { useState, useEffect, useMemo, useCallback } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy, Keyboard } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { Vocabulary, QuizQuestion } from '../types';
import { useSoundEffects } from '../hooks/useSoundEffects';

function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function generateQuestions(vocabulary: Vocabulary[], count: number): QuizQuestion[] {
    const shuffledVocab = shuffleArray(vocabulary).slice(0, count);
    return shuffledVocab.map((vocab, index) => {
        const rand = Math.random();
        const type = rand < 0.33 ? 'meaning' : rand < 0.66 ? 'character' : 'pinyin';
        const otherVocab = vocabulary.filter(v => v.id !== vocab.id);

        let correctAnswer: string;
        let wrongOptions: string[];
        let question: string;

        if (type === 'meaning') {
            correctAnswer = vocab.meaning;
            wrongOptions = shuffleArray(otherVocab).slice(0, 3).map(v => v.meaning);
            question = `"${vocab.character}" nghĩa là gì?`;
        } else if (type === 'character') {
            correctAnswer = vocab.character;
            wrongOptions = shuffleArray(otherVocab).slice(0, 3).map(v => v.character);
            question = `Chữ nào có nghĩa "${vocab.meaning}"?`;
        } else {
            correctAnswer = vocab.pinyin;
            wrongOptions = shuffleArray(otherVocab).slice(0, 3).map(v => v.pinyin);
            question = `Phiên âm của "${vocab.character}" là gì?`;
        }

        const options = shuffleArray([correctAnswer, ...wrongOptions]);
        return { id: index, type, question, correctAnswer, options, vocab };
    });
}

export function Quiz() {
    const { vocabulary, cardProgress, setCurrentView, updateCardProgress } = useAppStore();
    const { playSound } = useSoundEffects();
    const learnedVocab = useMemo(() => vocabulary.filter(v => cardProgress[v.id]), [vocabulary, cardProgress]);

    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [completed, setCompleted] = useState(false);
    const [wrongAnswers, setWrongAnswers] = useState<Vocabulary[]>([]);
    const [answerAnimation, setAnswerAnimation] = useState<'correct' | 'incorrect' | null>(null);

    // FIXED: Only generate questions ONCE or when explicitly reset (questions.length === 0)
    // This prevents re-generation when `cardProgress` updates (which updates `learnedVocab`)
    useEffect(() => {
        if (questions.length === 0 && learnedVocab.length >= 4) {
            setQuestions(generateQuestions(learnedVocab, Math.min(10, learnedVocab.length)));
        }
    }, [learnedVocab, questions.length]);

    const currentQuestion = questions[currentIndex];
    const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

    const handleAnswer = useCallback((answer: string) => {
        if (showResult || !currentQuestion) return;
        setSelectedAnswer(answer);
        setShowResult(true);

        const isCorrect = answer === currentQuestion.correctAnswer;
        if (isCorrect) {
            setScore(prev => prev + 1);
            playSound('correct');
            setAnswerAnimation('correct');
            updateCardProgress(currentQuestion.vocab.id, 4);
        } else {
            setWrongAnswers(prev => [...prev, currentQuestion.vocab]);
            playSound('incorrect');
            setAnswerAnimation('incorrect');
            updateCardProgress(currentQuestion.vocab.id, 2);
        }

        setTimeout(() => setAnswerAnimation(null), 500);
    }, [showResult, currentQuestion, playSound, updateCardProgress]);

    const handleNext = useCallback(() => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setShowResult(false);
        } else {
            setCompleted(true);
            const accuracy = Math.round(((score + (selectedAnswer === currentQuestion?.correctAnswer ? 1 : 0)) / questions.length) * 100);
            if (accuracy >= 80) playSound('levelUp');
        }
    }, [currentIndex, questions.length, score, selectedAnswer, currentQuestion, playSound]);

    const handleRestart = () => {
        setQuestions(generateQuestions(learnedVocab, Math.min(10, learnedVocab.length)));
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
        setCompleted(false);
        setWrongAnswers([]);
    };

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (completed) return;

            if (!showResult && currentQuestion) {
                // 1-4 or A-D to select answer
                const keyMap: Record<string, number> = {
                    '1': 0, '2': 1, '3': 2, '4': 3,
                    'a': 0, 'b': 1, 'c': 2, 'd': 3,
                    'A': 0, 'B': 1, 'C': 2, 'D': 3
                };
                const index = keyMap[e.key];
                if (index !== undefined && currentQuestion.options[index]) {
                    handleAnswer(currentQuestion.options[index]);
                }
            } else if (showResult) {
                // Enter or Space to continue
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNext();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [showResult, currentQuestion, completed, handleAnswer, handleNext]);

    if (learnedVocab.length < 4) {
        return (
            <div className="container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <div className="empty-state">
                    <div className="empty-state-icon">📝</div>
                    <h2 className="empty-state-title">Chưa đủ từ vựng</h2>
                    <p className="empty-state-text">Bạn cần học ít nhất 4 từ để làm bài kiểm tra.<br />Đã học: {learnedVocab.length}/4 từ</p>
                    <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => setCurrentView('learn')}>Học từ mới</button>
                </div>
            </div>
        );
    }

    if (completed) {
        const accuracy = Math.round((score / questions.length) * 100);
        return (
            <div className="container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: 500, margin: '0 auto', padding: '2rem' }}>
                    <Trophy size={64} color={accuracy >= 80 ? '#22c55e' : accuracy >= 50 ? '#eab308' : '#ef4444'} style={{ marginBottom: '1rem' }} />
                    <h2 style={{ marginBottom: '0.5rem' }}>Kết quả kiểm tra</h2>
                    <div style={{ fontSize: '3rem', fontWeight: 700, color: accuracy >= 80 ? 'var(--success-400)' : accuracy >= 50 ? 'var(--warning-400)' : 'var(--accent-400)', marginBottom: '1rem' }}>{accuracy}%</div>
                    <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
                        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--success-400)' }}>{score}</div><div className="stat-label">Đúng</div></div>
                        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--accent-400)' }}>{questions.length - score}</div><div className="stat-label">Sai</div></div>
                    </div>
                    {wrongAnswers.length > 0 && (
                        <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                            <h4 style={{ marginBottom: '0.5rem', color: 'var(--accent-400)' }}>Từ cần ôn lại:</h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {wrongAnswers.map(v => <span key={v.id} className="badge badge-danger">{v.character} - {v.meaning}</span>)}
                            </div>
                        </div>
                    )}
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button className="btn btn-secondary" onClick={() => setCurrentView('dashboard')}>Trang chủ</button>
                        <button className="btn btn-primary" onClick={handleRestart}><RotateCcw size={18} /> Làm lại</button>
                    </div>
                </div>
            </div>
        );
    }

    if (!currentQuestion) return <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>Đang tải...</div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h2>📝 Kiểm tra</h2>
                    <span style={{ color: 'var(--gray-400)' }}>Câu {currentIndex + 1}/{questions.length} • Điểm: {score}</span>
                </div>
                <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${progress}%` }} /></div>
            </div>

            <div
                className={`card ${answerAnimation === 'correct' ? 'animate-pulse' : answerAnimation === 'incorrect' ? 'animate-shake' : ''}`}
                style={{ maxWidth: 600, margin: '0 auto', marginBottom: '1.5rem' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>
                        {currentQuestion.type === 'meaning' ? 'Chọn nghĩa' : currentQuestion.type === 'character' ? 'Chọn chữ Hán' : 'Chọn phiên âm'}
                    </span>
                    <h3 style={{ fontSize: '1.25rem' }}>{currentQuestion.question}</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {currentQuestion.options.map((option, idx) => {
                        let className = 'quiz-option';
                        if (showResult) {
                            if (option === currentQuestion.correctAnswer) className += ' correct';
                            else if (option === selectedAnswer) className += ' incorrect';
                        } else if (option === selectedAnswer) className += ' selected';

                        // Button is disabled when result is shown
                        return (
                            <button key={idx} className={className} onClick={() => handleAnswer(option)} disabled={showResult}
                                style={{
                                    fontFamily: currentQuestion.type === 'character' ? 'var(--font-chinese)' : undefined,
                                    fontSize: currentQuestion.type === 'character' ? '1.5rem' : currentQuestion.type === 'pinyin' ? '1.1rem' : '1rem'
                                }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: '50%',
                                        background: 'var(--dark-surface-2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        border: '1px solid var(--glass-border)'
                                    }}>
                                        {idx + 1}
                                    </span>
                                    {option}
                                    {showResult && option === currentQuestion.correctAnswer && <CheckCircle size={20} color="var(--success-400)" style={{ marginLeft: 'auto' }} />}
                                    {showResult && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle size={20} color="var(--accent-400)" style={{ marginLeft: 'auto' }} />}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {showResult && (
                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <button className="btn btn-primary btn-lg" onClick={handleNext}>
                            {currentIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
                        </button>
                        <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--gray-500)' }}>
                            Nhấn Enter hoặc Space để tiếp tục
                        </div>
                    </div>
                )}

                {/* Keyboard hint */}
                {!showResult && (
                    <div style={{
                        marginTop: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        fontSize: '0.75rem',
                        color: 'var(--gray-500)'
                    }}>
                        <Keyboard size={14} />
                        <span>Nhấn 1-4 để chọn đáp án</span>
                    </div>
                )}
            </div>
        </div>
    );
}
