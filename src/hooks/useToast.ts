import { useState, useCallback } from 'react';
import type { ToastMessage } from '../components/Toast';

let toastId = 0;

export function useToast() {
    const [messages, setMessages] = useState<ToastMessage[]>([]);

    const showToast = useCallback((type: ToastMessage['type'], message: string, duration?: number) => {
        const id = `toast-${++toastId}`;
        setMessages(prev => [...prev, { id, type, message, duration }]);
    }, []);

    const removeToast = useCallback((id: string) => {
        setMessages(prev => prev.filter(m => m.id !== id));
    }, []);

    const showXP = useCallback((amount: number, reason?: string) => {
        showToast('xp', `+${amount} XP${reason ? ` - ${reason}` : ''}`, 2500);
    }, [showToast]);

    const showSuccess = useCallback((message: string) => {
        showToast('success', message, 2500);
    }, [showToast]);

    const showAchievement = useCallback((name: string) => {
        showToast('achievement', `🏆 Mở khóa: ${name}`, 4000);
    }, [showToast]);

    return {
        messages,
        showToast,
        removeToast,
        showXP,
        showSuccess,
        showAchievement
    };
}
