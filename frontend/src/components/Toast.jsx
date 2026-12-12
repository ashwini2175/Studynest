import { useCallback, useState } from 'react';
import { ToastContext } from './toastContext';

const styles = {
    success: 'bg-emerald-600',
    error: 'bg-red-600',
    info: 'bg-indigo-600',
};

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const dismiss = useCallback((id) => {
        setToasts((list) => list.filter((t) => t.id !== id));
    }, []);

    // Usage: toast('Saved!', 'success')
    const toast = useCallback((text, type = 'info') => {
        const id = Date.now() + Math.random();
        setToasts((list) => [...list, { id, text, type }]);
        setTimeout(() => dismiss(id), 4000);
    }, [dismiss]);

    return (
        <ToastContext.Provider value={toast}>
            {children}

            <div className="fixed top-5 right-5 z-[100] space-y-3 w-[calc(100%-2.5rem)] max-w-sm" aria-live="polite">
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        role="status"
                        className={`${styles[t.type]} text-white rounded-xl shadow-xl px-4 py-3 flex items-start gap-3 animate-[fadeIn_.25s_ease-out]`}
                    >
                        <span className="font-bold">{t.type === 'success' ? '✓' : t.type === 'error' ? '!' : 'i'}</span>
                        <p className="flex-1 text-sm font-medium">{t.text}</p>
                        <button onClick={() => dismiss(t.id)} className="opacity-70 hover:opacity-100" aria-label="Dismiss">✕</button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
