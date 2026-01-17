import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';

interface StreakCalendarProps {
    days?: number;
    compact?: boolean;
}

export function StreakCalendar({ days = 84, compact = true }: StreakCalendarProps) {
    const getStudyCalendar = useAppStore((s) => s.getStudyCalendar);
    const getStudyStreak = useAppStore((s) => s.getStudyStreak);
    const calendar = getStudyCalendar(days);
    const streak = getStudyStreak();

    const [hoveredDay, setHoveredDay] = useState<{ date: string; x: number; y: number } | null>(null);

    const getIntensityColor = (reviews: number, newWords: number): string => {
        const total = reviews + newWords * 2;
        if (total === 0) return 'rgba(255, 255, 255, 0.06)';
        if (total < 5) return 'rgba(34, 197, 94, 0.25)';
        if (total < 15) return 'rgba(34, 197, 94, 0.45)';
        if (total < 30) return 'rgba(34, 197, 94, 0.65)';
        return 'rgba(34, 197, 94, 0.9)';
    };

    const formatDate = (dateStr: string): string => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric', month: 'short' });
    };

    const today = new Date().toISOString().split('T')[0];

    // Calculate weeks for GitHub-style layout
    const weeks: typeof calendar[] = [];
    let currentWeek: typeof calendar = [];

    // Pad the beginning to align with week start
    const firstDate = new Date(calendar[0]?.date || new Date());
    const startPadding = firstDate.getDay(); // 0 = Sunday
    for (let i = 0; i < startPadding; i++) {
        currentWeek.push({ date: '', newWords: 0, reviews: 0, xpEarned: 0, studyMinutes: 0 });
    }

    calendar.forEach((day) => {
        currentWeek.push(day);
        if (currentWeek.length === 7) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
    });
    if (currentWeek.length > 0) {
        weeks.push(currentWeek);
    }

    const cellSize = compact ? 10 : 14;
    const cellGap = compact ? 2 : 3;

    return (
        <div className="card" style={{ marginBottom: '1.5rem', padding: compact ? '1rem' : '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h4 style={{ margin: 0, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-300)' }}>
                    📅 Lịch học tập
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--gray-500)' }}>🔥 {streak} ngày</span>
                </div>
            </div>

            {/* GitHub-style heatmap */}
            <div style={{ overflowX: 'auto', paddingBottom: '0.25rem' }}>
                <div style={{
                    display: 'flex',
                    gap: `${cellGap}px`,
                    minWidth: 'min-content'
                }}>
                    {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} style={{ display: 'flex', flexDirection: 'column', gap: `${cellGap}px` }}>
                            {week.map((day, dayIndex) => (
                                <div
                                    key={`${weekIndex}-${dayIndex}`}
                                    onMouseEnter={(e) => {
                                        if (day.date) {
                                            const rect = e.currentTarget.getBoundingClientRect();
                                            setHoveredDay({ date: day.date, x: rect.left, y: rect.top });
                                        }
                                    }}
                                    onMouseLeave={() => setHoveredDay(null)}
                                    style={{
                                        width: `${cellSize}px`,
                                        height: `${cellSize}px`,
                                        borderRadius: '2px',
                                        background: day.date ? getIntensityColor(day.reviews, day.newWords) : 'transparent',
                                        border: day.date === today ? '1px solid var(--primary-400)' : 'none',
                                        cursor: day.date ? 'pointer' : 'default',
                                        transition: 'transform 0.1s ease',
                                    }}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Legend */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '0.35rem',
                marginTop: '0.5rem',
                fontSize: '0.65rem',
                color: 'var(--gray-500)'
            }}>
                <span>Ít</span>
                {['rgba(255,255,255,0.06)', 'rgba(34,197,94,0.25)', 'rgba(34,197,94,0.45)', 'rgba(34,197,94,0.65)', 'rgba(34,197,94,0.9)'].map((color, i) => (
                    <div key={i} style={{
                        width: `${cellSize}px`,
                        height: `${cellSize}px`,
                        borderRadius: '2px',
                        background: color
                    }} />
                ))}
                <span>Nhiều</span>
            </div>

            {/* Tooltip */}
            {hoveredDay && (
                <div style={{
                    position: 'fixed',
                    left: hoveredDay.x,
                    top: hoveredDay.y - 60,
                    background: 'var(--dark-surface)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.75rem',
                    zIndex: 100,
                    pointerEvents: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    whiteSpace: 'nowrap'
                }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{formatDate(hoveredDay.date)}</div>
                    {(() => {
                        const day = calendar.find(d => d.date === hoveredDay.date);
                        if (!day) return null;
                        return (
                            <div style={{ color: 'var(--gray-400)' }}>
                                {day.newWords} từ mới • {day.reviews} ôn tập • +{day.xpEarned} XP
                            </div>
                        );
                    })()}
                </div>
            )}
        </div>
    );
}
