import { BookOpen, BarChart3, Brain, List, GraduationCap, Settings, BookMarked } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { ViewMode } from '../types';

export function Navigation() {
    const { currentView, setCurrentView } = useAppStore();

    const navItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
        { id: 'dashboard', label: 'Tổng quan', icon: <BarChart3 size={20} /> },
        { id: 'learn', label: 'Học mới', icon: <BookOpen size={20} /> },
        { id: 'review', label: 'Ôn tập', icon: <Brain size={20} /> },
        { id: 'quiz', label: 'Kiểm tra', icon: <GraduationCap size={20} /> },
        { id: 'vocabulary', label: 'Từ vựng', icon: <List size={20} /> },
        { id: 'radicals', label: 'Bộ thủ', icon: <BookMarked size={20} /> },
        { id: 'settings', label: 'Cài đặt', icon: <Settings size={20} /> },
    ];

    return (
        <nav className="nav">
            <div className="container nav-content">
                <a href="#" className="nav-logo" onClick={() => setCurrentView('dashboard')}>
                    <span className="nav-logo-icon">📚</span>
                    <span>HSK3 Master</span>
                </a>
                <div className="nav-links">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            className={`nav-link ${currentView === item.id ? 'active' : ''}`}
                            onClick={() => setCurrentView(item.id)}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}
