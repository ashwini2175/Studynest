
import { useNavigate } from 'react-router-dom';

function RoomCard({ room }) {
    const navigate = useNavigate();
    const active = Boolean(room.is_active);

    const handleBooking = () => {
        if (active) navigate(`/rooms?roomId=${room.id}`);
    };

    return (
        <article className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

            {/* Card Header */}
            <div className="flex justify-between items-start">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-3xl group-hover:scale-110 transition">
                    🏢
                </div>

                <span className={`text-xs font-bold px-3 py-2 rounded-full ${active
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                    {active ? '● Active' : '● Inactive'}
                </span>
            </div>

            {/* Room Information */}
            <div className="mt-5">
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest">
                    Study Space
                </p>

                <h3 className="text-xl font-extrabold text-[#172044] mt-1">
                    {room.name}
                </h3>

                <p className="text-sm text-slate-500 mt-1 capitalize">
                    {room.type}
                </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xs text-slate-500">Capacity</p>
                    <p className="font-bold text-slate-800 mt-1">
                        👥 {room.capacity} people
                    </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xs text-slate-500">Room Status</p>
                    <p className={`font-bold mt-1 ${active ? 'text-emerald-600' : 'text-red-600'}`}>
                        {active ? 'Available to book' : 'Unavailable'}
                    </p>
                </div>
            </div>

            {/* Booking Action */}
            <button
                onClick={handleBooking}
                disabled={!active}
                className="group/button w-full mt-6 flex justify-center items-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 hover:-translate-y-0.5 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none transition-all"
            >
                {active ? 'Book This Room' : 'Currently Unavailable'}
                {active && (
                    <span className="group-hover/button:translate-x-1 transition">→</span>
                )}
            </button>
        </article>
    );
}

export default RoomCard;
