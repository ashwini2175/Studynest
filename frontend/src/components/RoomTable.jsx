import { useState } from 'react';

const statusStyles = {
    true: 'bg-emerald-50 text-emerald-700',
    false: 'bg-red-50 text-red-700',
};

// Searchable room management table
function RoomTable({ rooms, loading, editingId, onEdit, onDeactivate }) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');

    const visible = rooms.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase()) &&
        (status === 'all' || String(Boolean(r.is_active)) === status));

    return (
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h2 className="text-xl font-extrabold text-[#172044]">Manage Rooms</h2>
                    <p className="text-sm text-slate-500 mt-1">View and manage all registered study spaces.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search rooms..."
                        className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-200" />
                    <select value={status} onChange={(e) => setStatus(e.target.value)}
                        className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-200 bg-white">
                        <option value="all">All statuses</option>
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="p-6 space-y-3">{[1, 2, 3].map((n) => <div key={n} className="h-14 bg-slate-100 rounded-xl animate-pulse" />)}</div>
            ) : visible.length === 0 ? (
                <div className="py-16 text-center px-5">
                    <div className="text-4xl mb-3">🏢</div>
                    <h3 className="font-bold text-slate-700">No rooms found</h3>
                    <p className="text-sm text-slate-500 mt-2">{rooms.length ? 'Try a different search.' : 'Add your first room using the form above.'}</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                        <thead className="bg-slate-50 border-y border-slate-100">
                            <tr>{['Room', 'Type', 'Capacity', 'Status', 'Actions'].map((h) => (
                                <th key={h} className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                            ))}</tr>
                        </thead>
                        <tbody>
                            {visible.map((room) => (
                                <tr key={room.id} className={`border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition ${editingId === room.id ? 'bg-indigo-50/50' : ''}`}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">🏢</div>
                                            <span className="font-bold text-slate-800">{room.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 capitalize">{room.type}</td>
                                    <td className="px-6 py-4 text-slate-600">{room.capacity} people</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-full ${statusStyles[Boolean(room.is_active)]}`}>
                                            ● {room.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => onEdit(room)} className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-100 transition">Edit</button>
                                            {room.is_active && (
                                                <button onClick={() => onDeactivate(room)} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition">Deactivate</button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default RoomTable;
