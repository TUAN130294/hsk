import { useEffect, useState } from 'react';
import { Check, AlertTriangle, Trophy, Zap, X } from 'lucide-react';

export interface ToastMessage {
    id: string;
    type: 'success' | 'warning' | 'error' | 'xp' | 'achievement';
    message: string;
    duration?: number;
}

interface ToastProps {
    messages: ToastMessage[];
    onRemove: (id: string) => void;
}

export function Toast({ messages, onRemove }: ToastProps) {
    return (
        <div style={{
            position: 'fixed',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            zIndex: 1001,
            pointerEvents: 'none',
            width: '90%',
            maxWidth: '360px'
        }}>
            {messages.map((msg) => (
                <ToastItem key={msg.id} message={msg} onRemove={onRemove} />
            ))}
        </div>
    );
}

function ToastItem({ message, onRemove }: { message: ToastMessage; onRemove: (id: string) => void }) {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const duration = message.duration || 3000;
        const exitTimer = setTimeout(() => setIsExiting(true), duration - 300);
        const removeTimer = setTimeout(() => onRemove(message.id), duration);

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(removeTimer);
        };
    }, [message.id, message.duration, onRemove]);

    const getIcon = () => {
        switch (message.type) {
            case 'success': return <Check size={18} color="#22c55e" />;
            case 'warning': return <AlertTriangle size={18} color="#f59e0b" />;
            case 'error': return <X size={18} color="#ef4444" />;
            case 'xp': return <Zap size={18} color="#fbbf24" />;
            case 'achievement': return <Trophy size={18} color="#fbbf24" />;
        }
    };

    const getBorderColor = () => {
        switch (message.type) {
            case 'success': return 'rgba(34, 197, 94, 0.5)';
            case 'warning': return 'rgba(245, 158, 11, 0.5)';
            case 'error': return 'rgba(239, 68, 68, 0.5)';
            case 'xp': return 'rgba(251, 191, 36, 0.5)';
            case 'achievement': return 'rgba(251, 191, 36, 0.5)';
        }
    };

    const getBgGradient = () => {
        switch (message.type) {
            case 'success': return 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), var(--dark-surface))';
            case 'warning': return 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), var(--dark-surface))';
            case 'error': return 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), var(--dark-surface))';
            case 'xp': return 'linear-gradient(135deg, rgba(251, 191, 36, 0.15), var(--dark-surface))';
            case 'achievement': return 'linear-gradient(135deg, rgba(251, 191, 36, 0.2), var(--dark-surface))';
        }
    };

    return (
        <div
            style={{
                background: getBgGradient(),
                border: `1px solid ${getBorderColor()}`,
                borderRadius: 'var(--radius-lg)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                pointerEvents: 'auto',
                animation: isExiting ? 'fadeOut 0.3s ease forwards' : 'slideUp 0.3s ease',
            }}
        >
            {getIcon()}
            <span style={{ flex: 1, fontSize: '0.9rem', color: 'var(--gray-100)' }}>
                {message.message}
            </span>
        </div>
    );
}

// CSS for fadeOut animation - add to index.css
// @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
