import { useState, useMemo } from 'react';
import { Search, BookMarked, Hash, X } from 'lucide-react'; // Added X icon
import { useAppStore } from '../store/useAppStore';
import type { Radical, Vocabulary } from '../types';
import { Flashcard } from './Flashcard'; // Import Flashcard

interface RadicalWithVocab extends Radical {
    vocabCount: number;
    vocabList: Vocabulary[]; // Changed to full Vocabulary object
}

export function Radicals() {
    const { vocabulary } = useAppStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRadical, setSelectedRadical] = useState<RadicalWithVocab | null>(null);
    const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null); // New state for modal
    const [isFlipped, setIsFlipped] = useState(false); // New state for flashcard

    const radicals = useMemo(() => {
        const radicalMap = new Map<string, RadicalWithVocab>();

        vocabulary.forEach(vocab => {
            const key = vocab.radical.character;
            if (radicalMap.has(key)) {
                const existing = radicalMap.get(key)!;
                existing.vocabCount++;
                existing.vocabList.push(vocab); // Push full vocab
            } else {
                radicalMap.set(key, {
                    ...vocab.radical,
                    vocabCount: 1,
                    vocabList: [vocab] // Push full vocab
                });
            }
        });

        return Array.from(radicalMap.values()).sort((a, b) => b.vocabCount - a.vocabCount);
    }, [vocabulary]);

    const filteredRadicals = useMemo(() => {
        if (!searchQuery) return radicals;
        const q = searchQuery.toLowerCase();
        return radicals.filter(r =>
            r.character.includes(q) ||
            r.name.toLowerCase().includes(q) ||
            r.meaning.toLowerCase().includes(q)
        );
    }, [radicals, searchQuery]);

    const handleVocabClick = (vocab: Vocabulary) => {
        setSelectedVocab(vocab);
        setIsFlipped(false); // Default to front side
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookMarked size={24} color="var(--primary-400)" /> Bộ thủ tiếng Trung
                <span className="badge badge-primary" style={{ marginLeft: '0.5rem' }}>{radicals.length} bộ</span>
            </h2>

            <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
                <p style={{ color: 'var(--gray-300)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    Bộ thủ (部首) là các thành phần cơ bản cấu tạo nên chữ Hán. Học bộ thủ giúp bạn nhớ và đoán nghĩa chữ Hán dễ dàng hơn.
                    Mỗi bộ thủ có nghĩa riêng và xuất hiện trong nhiều chữ khác nhau.
                </p>
            </div>

            <div className="search-container" style={{ marginBottom: '1.5rem' }}>
                <Search size={18} className="search-icon" />
                <input
                    type="text"
                    className="input search-input"
                    placeholder="Tìm bộ thủ..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selectedRadical ? '1fr 350px' : '1fr', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem' }}>
                    {filteredRadicals.map((radical) => (
                        <div
                            key={radical.character}
                            className="card card-hover"
                            onClick={() => setSelectedRadical(radical)}
                            style={{
                                cursor: 'pointer',
                                textAlign: 'center',
                                padding: '1.25rem 1rem',
                                borderColor: selectedRadical?.character === radical.character ? 'var(--primary-500)' : undefined,
                                background: selectedRadical?.character === radical.character ? 'rgba(59, 130, 246, 0.1)' : undefined
                            }}
                        >
                            <div style={{
                                fontSize: '2.5rem',
                                fontFamily: 'var(--font-chinese)',
                                color: '#a78bfa',
                                marginBottom: '0.5rem'
                            }}>
                                {radical.character}
                            </div>
                            <div style={{ fontWeight: 600, color: 'var(--gray-100)', marginBottom: '0.25rem' }}>
                                {radical.name}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '0.5rem' }}>
                                {radical.meaning}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', color: 'var(--primary-400)', fontSize: '0.75rem' }}>
                                <Hash size={12} />
                                <span>{radical.vocabCount} từ</span>
                            </div>
                        </div>
                    ))}
                    {filteredRadicals.length === 0 && (
                        <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                            <div className="empty-state-icon">🔍</div>
                            <div className="empty-state-title">Không tìm thấy</div>
                        </div>
                    )}
                </div>

                {selectedRadical && (
                    <div className="card" style={{ position: 'sticky', top: '5rem', height: 'fit-content' }}>
                        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                            <div style={{
                                fontSize: '4rem',
                                fontFamily: 'var(--font-chinese)',
                                color: '#a78bfa',
                                marginBottom: '0.5rem'
                            }}>
                                {selectedRadical.character}
                            </div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                {selectedRadical.name}
                            </div>
                            <div style={{ color: 'var(--gray-400)' }}>
                                {selectedRadical.meaning}
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '0.5rem' }}>
                                Số nét: {selectedRadical.strokeCount}
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '0.5rem' }}>
                                Ví dụ bộ thủ
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {selectedRadical.examples.map((ex, idx) => (
                                    <span
                                        key={idx}
                                        style={{
                                            padding: '0.5rem 0.75rem',
                                            background: 'var(--dark-surface)',
                                            borderRadius: 'var(--radius-md)',
                                            fontFamily: 'var(--font-chinese)',
                                            fontSize: '1.25rem'
                                        }}
                                    >
                                        {ex}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '0.5rem' }}>
                                Từ vựng trong bộ ({selectedRadical.vocabCount} từ)
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '400px', overflowY: 'auto' }}>
                                {selectedRadical.vocabList.map((vocab, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => handleVocabClick(vocab)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            padding: '0.5rem',
                                            background: 'var(--gray-50)',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            transition: 'background 0.2s',
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--gray-100)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'var(--gray-50)'}
                                    >
                                        <span style={{ fontFamily: 'var(--font-chinese)', fontSize: '1.25rem', color: 'var(--primary-400)', minWidth: '2rem', textAlign: 'center' }}>
                                            {vocab.character}
                                        </span>
                                        <span style={{ color: 'var(--gray-500)', fontSize: '0.9rem', fontWeight: 500 }}>
                                            {vocab.meaning}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal for User Detail */}
            {selectedVocab && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    backdropFilter: 'blur(4px)'
                }} onClick={() => setSelectedVocab(null)}>
                    <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }} onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedVocab(null)}
                            style={{
                                position: 'absolute',
                                top: 0,
                                right: '-3rem',
                                background: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '2.5rem',
                                height: '2.5rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                            }}
                        >
                            <X size={20} color="#333" />
                        </button>
                        <Flashcard vocab={selectedVocab} isFlipped={isFlipped} onFlip={() => setIsFlipped(!isFlipped)} />
                    </div>
                </div>
            )}
        </div>
    );
}
