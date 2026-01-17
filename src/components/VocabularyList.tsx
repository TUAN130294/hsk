import { useState } from 'react';
import { Search, Volume2, BookOpen } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { Vocabulary } from '../types';

export function VocabularyList() {
    const { vocabulary, cardProgress, searchQuery, setSearchQuery, filteredVocabulary, selectedHskLevels } = useAppStore();
    const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);
    const [filterTopic, setFilterTopic] = useState<string>('all');
    const [filterHskLevel, setFilterHskLevel] = useState<number>(0);

    const topics = [...new Set(vocabulary.map(v => v.topic))];
    let displayVocab = filteredVocabulary().filter(v => selectedHskLevels.includes(v.hskLevel));
    if (filterTopic !== 'all') displayVocab = displayVocab.filter(v => v.topic === filterTopic);
    if (filterHskLevel !== 0) displayVocab = displayVocab.filter(v => v.hskLevel === filterHskLevel);

    const playAudio = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    };

    const getStatus = (vocabId: number) => {
        const progress = cardProgress[vocabId];
        if (!progress) return 'new';
        return progress.status;
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={24} color="var(--primary-400)" /> Từ vựng HSK 1-3
                <span className="badge badge-primary" style={{ marginLeft: '0.5rem' }}>{displayVocab.length} từ</span>
            </h2>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <div className="search-container" style={{ flex: 1, minWidth: 200 }}>
                    <Search size={18} className="search-icon" />
                    <input type="text" className="input search-input" placeholder="Tìm kiếm..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
                <select className="input" style={{ width: 'auto', minWidth: 120 }} value={filterHskLevel} onChange={(e) => setFilterHskLevel(parseInt(e.target.value))}>
                    <option value="0">Tất cả HSK</option>
                    {selectedHskLevels.map(level => <option key={level} value={level}>HSK {level}</option>)}
                </select>
                <select className="input" style={{ width: 'auto', minWidth: 150 }} value={filterTopic} onChange={(e) => setFilterTopic(e.target.value)}>
                    <option value="all">Tất cả chủ đề</option>
                    {topics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
                </select>
            </div>

            <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
                <div className="stat-card"><div className="stat-value">{Object.keys(cardProgress).length}</div><div className="stat-label">Đã học</div></div>
                <div className="stat-card"><div className="stat-value" style={{ color: 'var(--success-400)' }}>{Object.values(cardProgress).filter(p => p.status === 'mastered').length}</div><div className="stat-label">Thành thạo</div></div>
                <div className="stat-card"><div className="stat-value" style={{ color: 'var(--warning-400)' }}>{Object.values(cardProgress).filter(p => p.status === 'learning').length}</div><div className="stat-label">Đang học</div></div>
                <div className="stat-card"><div className="stat-value">{vocabulary.length - Object.keys(cardProgress).length}</div><div className="stat-label">Chưa học</div></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selectedVocab ? '1fr 350px' : '1fr', gap: '1.5rem' }}>
                <div className="vocab-list">
                    {displayVocab.map((vocab) => (
                        <div key={vocab.id} className="vocab-item" onClick={() => setSelectedVocab(vocab)}
                            style={{ borderColor: selectedVocab?.id === vocab.id ? 'var(--primary-500)' : undefined, background: selectedVocab?.id === vocab.id ? 'rgba(59, 130, 246, 0.1)' : undefined }}>
                            <div className="vocab-char">{vocab.character}</div>
                            <div className="vocab-info">
                                <div className="vocab-pinyin">{vocab.pinyin}</div>
                                <div className="vocab-meaning">{vocab.meaning}</div>
                            </div>
                            <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>HSK{vocab.hskLevel}</span>
                            <span className="badge badge-secondary" style={{ fontSize: '0.7rem', background: 'var(--dark-surface)', color: 'var(--gray-300)', border: '1px solid var(--dark-border)' }}>{vocab.topic}</span>
                            <div className={`vocab-status ${getStatus(vocab.id)}`} title={getStatus(vocab.id)} />
                            <button className="btn btn-icon btn-secondary" style={{ width: 36, height: 36 }} onClick={(e) => { e.stopPropagation(); playAudio(vocab.character); }}>
                                <Volume2 size={16} />
                            </button>
                        </div>
                    ))}
                    {displayVocab.length === 0 && <div className="empty-state"><div className="empty-state-icon">🔍</div><div className="empty-state-title">Không tìm thấy</div></div>}
                </div>

                {selectedVocab && (
                    <div className="card" style={{ position: 'sticky', top: '5rem', height: 'fit-content' }}>
                        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                            <div className="hanzi" style={{ marginBottom: '0.5rem' }}>{selectedVocab.character}</div>
                            <div className="pinyin">{selectedVocab.pinyin}</div>
                            <button className="btn btn-icon btn-secondary" style={{ marginTop: '0.5rem' }} onClick={() => playAudio(selectedVocab.character)}><Volume2 size={20} /></button>
                        </div>

                        {/* Modified Meaning Section - Prioritizes Han Viet */}
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '0.25rem' }}>Nghĩa</div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{selectedVocab.meaning}</div>
                            {selectedVocab.hanViet && (
                                <div style={{
                                    color: 'var(--bamboo-green)',
                                    fontWeight: 700,
                                    marginTop: '0.25rem',
                                    textTransform: 'uppercase',
                                    fontSize: '0.9rem'
                                }}>
                                    {selectedVocab.hanViet}
                                </div>
                            )}
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '0.25rem' }}>Bộ thủ</div>
                            <div className="radical-tag">
                                <span className="radical-char">{selectedVocab.radical.character}</span>
                                <div><div style={{ fontWeight: 600 }}>{selectedVocab.radical.name}</div><div className="radical-meaning">{selectedVocab.radical.meaning}</div></div>
                            </div>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '0.25rem' }}>Chiết tự</div>
                            <div style={{ fontSize: '0.9rem' }}>{selectedVocab.decomposition}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)', marginTop: '0.25rem' }}>{selectedVocab.mnemonic}</div>
                        </div>
                        <div style={{ background: 'var(--paper-bg)', borderRadius: 'var(--radius-lg)', padding: '0.75rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ fontFamily: 'var(--font-chinese)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>{selectedVocab.exampleSentence}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--cinnabar-red)', fontWeight: 600 }}>{selectedVocab.exampleSentencePinyin}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--ink-light)' }}>{selectedVocab.exampleSentenceMeaning}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
