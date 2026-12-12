import { useEffect, useState } from 'react';
import { getUsersForAdmin } from '../services/api';

// Admin-only: choose who a booking is for (the admin or a student)
function StudentPicker({ value, onChange }) {
    const [users, setUsers] = useState([]);
    const [query, setQuery] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        getUsersForAdmin()
            .then((data) => setUsers(data.users || []))
            .catch((err) => setError(err.message || 'Could not load students'));
    }, []);

    const q = query.trim().toLowerCase();
    const shown = users.filter((u) =>
        String(u.id) === value.id || `${u.name} ${u.email}`.toLowerCase().includes(q));

    const choose = (e) => {
        const id = e.target.value;
        const student = users.find((u) => String(u.id) === id);
        onChange({ id, label: id === 'self' ? 'yourself' : student?.name || '' });
    };

    return (
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 mb-6">
            <label className="block text-sm font-bold text-indigo-900">
                👤 Book this room for
                <select value={value.id} onChange={choose} required
                    className="block w-full mt-2 bg-white border border-indigo-200 rounded-xl p-3 font-normal text-slate-800 outline-none focus:ring-2 focus:ring-indigo-400">
                    <option value="">Select a student…</option>
                    <option value="self">Myself (admin)</option>
                    {shown.map((u) => (
                        <option key={u.id} value={u.id}>{u.name} · {u.email}</option>
                    ))}
                </select>
            </label>

            {users.length > 6 && (
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="🔍  Filter students by name or email…"
                    className="w-full mt-3 bg-white border border-indigo-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-400" />
            )}

            <p className={`text-xs mt-2 ${error ? 'text-red-600' : 'text-indigo-700'}`}>
                {error || 'The student will see this booking in their My Bookings page.'}
            </p>
        </div>
    );
}

export default StudentPicker;
