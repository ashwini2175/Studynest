function DashboardRoomCard({ room, onBook }) {
    return (
        <article className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition">
            <div className="flex justify-between items-center">
                <span className="text-3xl">🏢</span>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full">Ready to book</span>
            </div>
            <h3 className="font-bold text-lg text-slate-800 mt-4">{room.name}</h3>
            <p className="text-sm text-slate-500 mt-1 capitalize">{room.type} · Capacity {room.capacity}</p>
            <button onClick={onBook} className="group/btn w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-semibold transition">
                Book Room <span className="inline-block group-hover/btn:translate-x-1 transition">→</span>
            </button>
        </article>
    );
}

export default DashboardRoomCard;
