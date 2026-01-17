import { useEffect } from 'react';
import './index.css';
import { useAppStore } from './store/useAppStore';
import { Navigation, Dashboard, LearnSession, Quiz, VocabularyList, Settings, Radicals, ListeningPractice, Achievements, StatsDashboard } from './components';

function App() {
    const { currentView, checkAndUpdateStreak } = useAppStore();

    useEffect(() => {
        checkAndUpdateStreak();
    }, [checkAndUpdateStreak]);

    const renderView = () => {
        switch (currentView) {
            case 'dashboard': return <Dashboard />;
            case 'learn': return <LearnSession mode="learn" />;
            case 'review': return <LearnSession mode="review" />;
            case 'quiz': return <Quiz />;
            case 'vocabulary': return <VocabularyList />;
            case 'radicals': return <Radicals />;
            case 'settings': return <Settings />;
            case 'listening': return <ListeningPractice />;
            case 'achievements': return <Achievements />;
            case 'stats': return <StatsDashboard />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="app">
            <Navigation />
            <main style={{ flex: 1 }}>{renderView()}</main>
            <footer style={{ textAlign: 'center', padding: '1.5rem', borderTop: '1px solid var(--glass-border)', color: 'var(--gray-500)', fontSize: '0.875rem' }}>
                <p>🇨🇳 HSK3 Master - Học tiếng Trung hiệu quả với phương pháp bộ thủ</p>
            </footer>
        </div>
    );
}

export default App;
