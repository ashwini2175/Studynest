import { useEffect, useState } from 'react';

const modes = { focus: 25 * 60, break: 5 * 60 };
const format = (v) => `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;

// Pomodoro timer with progress bar and live tab title
function FocusTimer() {
    const [mode, setMode] = useState('focus');
    const [timer, setTimer] = useState(modes.focus);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return;
        const interval = setInterval(() => {
            setTimer((t) => {
                if (t <= 1) { setRunning(false); return 0; }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [running]);

    // Show the countdown in the browser tab while running
    useEffect(() => {
        document.title = running ? `${format(timer)} · StudyNest` : 'StudyNest – Study Room Booking';
        return () => { document.title = 'StudyNest – Study Room Booking'; };
    }, [timer, running]);

    const changeMode = (value) => { setRunning(false); setMode(value); setTimer(modes[value]); };
    const progress = ((modes[mode] - timer) / modes[mode]) * 100;

    return (
        <section className="bg-[#201D64] rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
                <p className="text-xs text-indigo-200 font-bold tracking-widest">STUDY SMART</p>
                <h2 className="text-2xl font-extrabold mt-2">{timer === 0 ? 'Session complete! 🎉' : mode === 'focus' ? 'Focus Time 🎯' : 'Break Time ☕'}</h2>
                <p className="text-sm text-indigo-200 mt-2">Stay focused, one session at a time.</p>
                <div className="flex gap-2 mt-4">
                    {Object.keys(modes).map((value) => (
                        <button key={value} onClick={() => changeMode(value)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition ${mode === value ? 'bg-white text-indigo-700' : 'bg-white/10 hover:bg-white/20'}`}>
                            {value === 'focus' ? 'Focus 25m' : 'Break 5m'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="text-center w-full md:w-64">
                <p className="text-5xl font-extrabold tabular-nums">{format(timer)}</p>
                <div className="h-2 bg-white/15 rounded-full mt-4 overflow-hidden">
                    <div className="h-full bg-indigo-300 rounded-full transition-all duration-1000 ease-linear" style={{ width: `${progress}%` }} />
                </div>
                <div className="flex justify-center gap-2 mt-5">
                    <button disabled={timer === 0} onClick={() => setRunning(!running)}
                        className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold disabled:opacity-50 hover:-translate-y-0.5 transition">
                        {running ? 'Pause' : 'Start'}
                    </button>
                    <button onClick={() => { setRunning(false); setTimer(modes[mode]); }}
                        className="border border-white/40 px-5 py-3 rounded-xl font-bold hover:bg-white/10 transition">Reset</button>
                </div>
            </div>
        </section>
    );
}

export default FocusTimer;
