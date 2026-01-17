import { X, Volume2, Languages, Info } from 'lucide-react';
import type { Vocabulary } from '../types';
import { useAppStore } from '../store/useAppStore';

interface VocabDetailPopupProps {
    vocab: Vocabulary;
    onClose: () => void;
}

export function VocabDetailPopup({ vocab, onClose }: VocabDetailPopupProps) {
    const showHanViet = useAppStore((s) => s.settings.showHanViet);

    const playAudio = (text: string, rate: number = 0.8) => {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = rate;
        speechSynthesis.speak(utterance);
    };

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0, 0, 0, 0.8)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                padding: '1rem',
                animation: 'fadeIn 0.2s ease'
            }}
            onClick={onClose}
        >
            <div
                className="card"
                style={{
                    maxWidth: '400px',
                    width: '100%',
                    maxHeight: '80vh',
                    overflow: 'auto',
                    animation: 'slideUp 0.3s ease'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <span className="badge badge-primary">HSK {vocab.hskLevel} • {vocab.topic}</span>
                    <button
                        className="btn btn-icon btn-secondary"
                        onClick={onClose}
                        style={{ padding: '0.25rem' }}
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Main Character */}
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <div className="hanzi hanzi-large" style={{ marginBottom: '0.5rem' }}>{vocab.character}</div>
                    <div className="pinyin" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{vocab.pinyin}</div>

                    <button
                        className="btn btn-primary"
                        onClick={() => playAudio(vocab.character)}
                        style={{ padding: '0.5rem 1rem' }}
                    >
                        <Volume2 size={16} /> Phát âm
                    </button>
                </div>

                {/* Meaning */}
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-50)', marginBottom: '0.25rem' }}>
                        {vocab.meaning}
                    </div>
                    <div style={{ color: 'var(--gray-400)' }}>{vocab.meaningEn}</div>
                </div>

                {/* Hán-Việt */}
                {showHanViet && vocab.hanViet && (
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.1))',
                        border: '1px solid rgba(34, 197, 94, 0.4)',
                        borderRadius: 'var(--radius-lg)',
                        padding: '0.75rem',
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <Languages size={18} color="#22c55e" />
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#22c55e', fontWeight: 600, marginBottom: '0.125rem' }}>
                                🇻🇳 Hán-Việt
                            </div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#4ade80', textTransform: 'uppercase' }}>
                                {vocab.hanViet}
                            </div>
                        </div>
                    </div>
                )}

                {/* Radical */}
                <div style={{
                    background: 'rgba(59, 130, 246, 0.1)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '0.75rem',
                    marginBottom: '1rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: 40,
                            height: 40,
                            borderRadius: 'var(--radius-md)',
                            background: 'rgba(59, 130, 246, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: 'var(--font-chinese)',
                            fontSize: '1.5rem'
                        }}>
                            {vocab.radical.character}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{vocab.radical.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>{vocab.radical.meaning}</div>
                        </div>
                    </div>
                </div>

                {/* Decomposition & Mnemonic */}
                <div style={{
                    background: 'rgba(139, 92, 246, 0.1)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '0.75rem',
                    marginBottom: '1rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Info size={14} color="#a78bfa" />
                        <span style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: 600 }}>Chiết tự</span>
                    </div>
                    <div style={{ fontSize: '1rem', color: 'var(--gray-200)', marginBottom: '0.5rem' }}>
                        {vocab.decomposition}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)', fontStyle: 'italic' }}>
                        {vocab.mnemonic}
                    </div>
                </div>

                {/* Example Sentence */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '0.75rem'
                }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>Ví dụ</div>
                    <div
                        style={{ fontFamily: 'var(--font-chinese)', fontSize: '1.1rem', marginBottom: '0.25rem', cursor: 'pointer' }}
                        onClick={() => playAudio(vocab.exampleSentence, 0.7)}
                    >
                        {vocab.exampleSentence} <Volume2 size={14} style={{ opacity: 0.5 }} />
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary-300)' }}>{vocab.exampleSentencePinyin}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>{vocab.exampleSentenceMeaning}</div>
                </div>
            </div>
        </div>
    );
}
