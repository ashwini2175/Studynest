import { useEffect, useState } from 'react';

// Counts up smoothly to numeric values; shows text values as-is
function StatCard({ label, value, icon, color = 'bg-indigo-100', loading = false }) {
    const [shown, setShown] = useState(0);
    const isNumber = typeof value === 'number';

    useEffect(() => {
        if (!isNumber) return;
        let current = 0;
        const step = Math.max(1, Math.ceil(value / 20));
        const timer = setInterval(() => {
            current = Math.min(value, current + step);
            setShown(current);
            if (current >= value) clearInterval(timer);
        }, 30);
        return () => clearInterval(timer);
    }, [value, isNumber]);

    return (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-lg transition">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    {loading ? (
                        <div className="h-9 w-16 bg-slate-100 rounded-lg animate-pulse mt-3" />
                    ) : (
                        <h3 className="text-3xl font-extrabold text-[#25236B] mt-3 tabular-nums">
                            {isNumber ? shown : value}
                        </h3>
                    )}
                </div>
                <span className={`${color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                    {icon}
                </span>
            </div>
        </div>
    );
}

export default StatCard;
