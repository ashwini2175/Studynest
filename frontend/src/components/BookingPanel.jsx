import { useEffect, useRef, useState } from 'react';
import { checkAvailability, createBooking } from '../services/api';
import { useToast } from './toastContext';
import { useAuth } from '../context/AuthContext';
import StudentPicker from './StudentPicker';
import { initialBooking as initial, bookingFields as fields, quickSlots, getToday } from '../utils/bookingUtils';


function BookingPanel({ room, onClose }) {
    const toast = useToast();
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const panelRef = useRef(null);
    const [booking, setBooking] = useState(initial);
    const [available, setAvailable] = useState(false);
    const [busy, setBusy] = useState(null); // 'check' | 'book' | null
    const [notice, setNotice] = useState(null);
    const [forUser, setForUser] = useState({ id: '', label: '' }); // admin only: who the booking is for

    // Bring the panel into view when a room is chosen
    useEffect(() => {
        panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, [room.id]);

    const update = (changes) => {
        setBooking((prev) => ({ ...prev, ...changes }));
        setAvailable(false);
        setNotice(null);
    };

    const params = () => ({
        roomId: room.id, date: booking.booking_date, startTime: booking.start_time, endTime: booking.end_time,
        // Admin booking for a student: the backend assigns the booking to that user
        ...(isAdmin && forUser.id && forUser.id !== 'self' && { userId: Number(forUser.id) }),
    });

    const checkSlot = async (e) => {
        e.preventDefault();
        if (booking.start_time >= booking.end_time) {
            return setNotice({ text: 'End time must be later than start time.', type: 'error' });
        }
        setBusy('check');
        try {
            const result = await checkAvailability(params());
            setAvailable(result.available === true);
            setNotice({
                text: result.available ? 'Room available! You can confirm your booking.' : result.message || 'Not available for that time.',
                type: result.available ? 'success' : 'error',
            });
        } catch (error) {
            setNotice({ text: error.message, type: 'error' });
        } finally {
            setBusy(null);
        }
    };

    const confirmBooking = async () => {
        setBusy('book');
        try {
            const result = await createBooking(params());
            toast(isAdmin && forUser.id !== 'self' ? `Room booked for ${forUser.label}.` : result.message || 'Booking confirmed successfully!', 'success');
            onClose();
        } catch (error) {
            setAvailable(false);
            setNotice({ text: error.message, type: 'error' });
        } finally {
            setBusy(null);
        }
    };

    return (
        <section ref={panelRef} className="bg-white rounded-3xl border-2 border-indigo-100 shadow-xl p-6 sm:p-8">
            <div className="flex justify-between gap-3 mb-6">
                <div>
                    <p className="text-xs text-indigo-500 font-bold tracking-widest">RESERVE YOUR SPACE</p>
                    <h2 className="text-2xl font-extrabold text-[#172044] mt-2">Book {room.name}</h2>
                    <p className="text-sm text-slate-500 mt-1 capitalize">👥 {room.capacity} people · {room.type}</p>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-red-500 text-xl h-fit" aria-label="Close booking">✕</button>
            </div>

            {notice && (
                <div role="alert" className={`rounded-xl p-4 mb-6 text-sm font-medium ${notice.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                    {notice.text}
                </div>
            )}

            <form onSubmit={checkSlot}>
                {isAdmin && <StudentPicker value={forUser} onChange={(v) => { setForUser(v); setAvailable(false); setNotice(null); }} />}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {fields.map((f) => (
                        <label key={f.name} className="text-sm font-semibold text-slate-700">
                            {f.label}
                            <input {...f} min={f.type === 'date' ? getToday() : undefined} value={booking[f.name]} required
                                onChange={(e) => update({ [f.name]: e.target.value })}
                                className="block w-full mt-2 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-400" />
                        </label>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-5">
                    <span className="text-xs font-semibold text-slate-500">Quick slots:</span>
                    {quickSlots.map(([start, end]) => (
                        <button key={start} type="button" onClick={() => update({ start_time: start, end_time: end })}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${booking.start_time === start && booking.end_time === end ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}>
                            {start} – {end}
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3 mt-7">
                    <button type="submit" disabled={busy !== null} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition">
                        {busy === 'check' ? 'Checking...' : 'Check Availability'}
                    </button>
                    <button type="button" onClick={confirmBooking} disabled={!available || busy !== null}
                        className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition">
                        {busy === 'book' ? 'Booking...' : 'Confirm Booking'}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default BookingPanel;
