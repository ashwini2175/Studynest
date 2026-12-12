import { useEffect } from 'react';

// Replaces window.confirm with a styled, keyboard-friendly dialog
function ConfirmModal({ open, title, message, confirmText = 'Confirm', danger = true, loading = false, onConfirm, onCancel }) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === 'Escape' && onCancel();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onCancel}
        >
            <div
                role="dialog"
                aria-modal="true"
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mb-4 ${danger ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'}`}>
                    {danger ? '⚠' : '?'}
                </div>

                <h3 className="text-xl font-extrabold text-[#172044]">{title}</h3>
                <p className="text-slate-500 mt-2 text-sm">{message}</p>

                <div className="flex gap-3 mt-6">
                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl font-semibold hover:bg-slate-50 transition"
                    >
                        Keep it
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className={`flex-1 text-white py-3 rounded-xl font-bold disabled:opacity-60 transition ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                    >
                        {loading ? 'Please wait...' : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmModal;
