import { Volume2, RotateCcw, ArrowRight, Info, Languages, Sparkles, BookOpen } from 'lucide-react';
import type { Vocabulary } from '../types';
import { useAppStore } from '../store/useAppStore';

interface FlashcardProps {
    vocab: Vocabulary;
    isFlipped: boolean;
    onFlip: () => void;
}

export function Flashcard({ vocab, isFlipped, onFlip }: FlashcardProps) {
    const showHanViet = useAppStore((s) => s.settings.showHanViet);

    const playAudio = () => {
        const utterance = new SpeechSynthesisUtterance(vocab.character);
        utterance.lang = 'zh-CN';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    };

    return (
        <div className="flashcard-container" onClick={onFlip}>
            <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
                {/* Front Face - Clean & Focal */}
                <div className="flashcard-face flashcard-front">
                    <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                        <button
                            className="btn btn-icon btn-secondary"
                            onClick={(e) => { e.stopPropagation(); playAudio(); }}
                            title="Phát âm"
                            style={{ width: 44, height: 44, borderRadius: '12px' }}
                        >
                            <Volume2 size={22} color="var(--hsk-blue)" />
                        </button>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                        <div className="hanzi hanzi-large" style={{ marginBottom: '1rem' }}>{vocab.character}</div>
                        <div className="pinyin" style={{ marginBottom: '2rem' }}>{vocab.pinyin}</div>

                        <div className="radical-tag">
                            <span className="radical-char">{vocab.radical.character}</span>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '2px' }}>Bộ thủ</div>
                                <div style={{ fontSize: '1rem', fontWeight: 700 }}>{vocab.radical.name}</div>
                            </div>
                        </div>
                    </div>

                    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', paddingBottom: '1rem' }}>
                        <span className="badge badge-primary">HSK {vocab.hskLevel} • {vocab.topic}</span>
                    </div>

                    <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', color: 'var(--gray-400)' }}>
                        <RotateCcw size={20} />
                    </div>
                </div>

                {/* Back Face - Organized Information */}
                <div className="flashcard-face flashcard-back">
                    <div style={{ width: '100%', height: '100%', overflowY: 'auto', paddingRight: '0.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                        {/* Header: Meaning */}
                        <div style={{ textAlign: 'center', paddingBottom: '1rem', borderBottom: '2px dashed var(--gray-200)' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <span className="hanzi" style={{ fontSize: '2rem' }}>{vocab.character}</span>
                                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--gray-500)' }}>{vocab.pinyin}</span>
                            </div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gray-800)', lineHeight: '1.3' }}>
                                {vocab.meaning}
                            </div>
                            {showHanViet && vocab.hanViet && (
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', background: '#ecfdf5', padding: '0.25rem 0.75rem', borderRadius: '20px', color: '#15803d' }}>
                                    <Languages size={14} />
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase' }}>{vocab.hanViet}</span>
                                </div>
                            )}
                        </div>

                        {/* Mnemonic / Breakdown */}
                        <div className="mnemonic-card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <Sparkles size={18} />
                                <span style={{ fontWeight: 800, fontSize: '0.85rem', textTransform: 'uppercase' }}>Ghi nhớ</span>
                            </div>
                            <div style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                                <span style={{ fontWeight: 700 }}>Chiết tự:</span>
                                <span>{vocab.decomposition}</span>
                            </div>
                            <div style={{ fontSize: '0.95rem', fontStyle: 'italic', lineHeight: '1.4' }}>
                                "{vocab.mnemonic}"
                            </div>
                        </div>

                        {/* Example */}
                        <div className="example-card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <BookOpen size={18} />
                                <span style={{ fontWeight: 800, fontSize: '0.85rem', textTransform: 'uppercase' }}>Ví dụ</span>
                            </div>
                            <div style={{ fontFamily: 'var(--font-chinese)', fontSize: '1.25rem', marginBottom: '0.25rem', lineHeight: '1.4' }}>{vocab.exampleSentence}</div>
                            <div style={{ fontSize: '0.9rem', color: '#3b82f6', marginBottom: '0.25rem', fontWeight: 600 }}>{vocab.exampleSentencePinyin}</div>
                            <div style={{ fontSize: '0.9rem', color: '#1e40af' }}>{vocab.exampleSentenceMeaning}</div>
                        </div>

                        <div style={{ height: '2rem' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
