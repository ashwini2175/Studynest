import { formatDate, formatTime, isCancelled, isUpcoming } from '../utils/bookingUtils';

function BookingCard({ booking: b, onCancel }) {
    const cancelled = isCancelled(b);

    return (
        <article className={`bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-lg transition ${cancelled ? 'opacity-70' : ''}`}>
            <div className="flex justify-between items-start gap-3">
                <div>
                    <span className="text-2xl">🏢</span>
                    <h3 className="font-extrabold text-lg text-[#172044] mt-3">{b.room_name || b.name || `Room ${b.room_id}`}</h3>
                    <p className="text-xs text-slate-400 mt-1">Booking #{b.id}</p>
                </div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${cancelled ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {cancelled ? 'Cancelled' : 'Confirmed'}
                </span>
            </div>

            <div className="border-t border-slate-100 mt-5 pt-5 space-y-3 text-sm">
                <p className="flex justify-between"><span className="text-slate-500">📅 Date</span><strong>{formatDate(b.booking_date)}</strong></p>
                <p className="flex justify-between"><span className="text-slate-500">🕒 Time</span><strong>{formatTime(b.start_time)} – {formatTime(b.end_time)}</strong></p>
            </div>

            {isUpcoming(b) && (
                <button onClick={() => onCancel(b)} className="w-full mt-6 py-3 rounded-xl bg-red-50 text-red-600 font-bold hover:bg-red-100 transition">
                    Cancel Booking
                </button>
            )}
        </article>
    );
}

export default BookingCard;
