
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import DashboardHero from '../components/DashboardHero';
import FocusTimer from '../components/FocusTimer';
import DashboardRoomCard from '../components/DashboardRoomCard';
import { getRooms } from '../services/api';

const actions = [
    { title: 'Study Rooms', description: 'Find your perfect space', icon: '🏢', path: '/rooms' },
    { title: 'My Bookings', description: 'Manage reservations', icon: '📅', path: '/my-bookings' },
];

function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        getRooms()
            .then(data => setRooms(data.rooms || []))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const activeRooms = rooms.filter(room => room.is_active);
    const filteredRooms = activeRooms.filter(room => {
        const matchesSearch = room.name.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' || room.type === filter;
        return matchesSearch && matchesFilter;
    });

    const metrics = [
        { label: 'Active Rooms', value: activeRooms.length, icon: '🏢', color: 'bg-indigo-100' },
        { label: 'Your Workspace', value: 'Ready', icon: '📚', color: 'bg-purple-100' },
        { label: 'Focus Session', value: '25 min', icon: '⏱️', color: 'bg-emerald-100' },
    ];

    return (
        <div className="min-h-screen bg-[#F5F6FC]">
            <Navbar />

            <main className="min-h-screen w-full lg:ml-64 lg:w-[calc(100%-256px)] pt-20 lg:pt-0">
                <div className="max-w-[1500px] mx-auto p-6 sm:p-8 space-y-8">

                    <DashboardHero user={user} />

                    {/* Metrics */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {metrics.map(item => <StatCard key={item.label} {...item} loading={loading && item.label === 'Active Rooms'} />)}
                    </section>

                    {/* Room Search and Filter */}
                    <section>
                        <div className="flex flex-wrap justify-between items-end gap-4 mb-5">
                            <div>
                                <h2 className="text-2xl font-extrabold text-[#172044]">Study Rooms</h2>
                                <p className="text-sm text-slate-500 mt-1">Find a space that works for you.</p>
                            </div>
                            <Link to="/rooms" className="text-indigo-600 font-bold text-sm">View all →</Link>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 mb-5">
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search rooms..."
                                className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                            />
                            <select
                                value={filter}
                                onChange={e => setFilter(e.target.value)}
                                className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                            >
                                <option value="all">All types</option>
                                {[...new Set(activeRooms.map(room => room.type))].map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {filteredRooms.slice(0, 6).map(room => (
                                <DashboardRoomCard key={room.id} room={room} onBook={() => navigate(`/rooms?roomId=${room.id}`)} />
                            ))}
                        </div>
                        {!filteredRooms.length && (
                            <p className="bg-white rounded-xl p-8 text-center text-slate-500">
                                No matching active rooms found.
                            </p>
                        )}
                    </section>

                    <FocusTimer />

                    {/* Quick Actions */}
                    <section>
                        <h2 className="text-2xl font-extrabold text-[#172044] mb-5">Quick Actions</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {actions.map(action => (
                                <Link key={action.path} to={action.path} className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex items-center gap-4">
                                    <span className="text-3xl bg-indigo-50 p-4 rounded-xl">{action.icon}</span>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-800">{action.title}</h3>
                                        <p className="text-sm text-slate-500 mt-1">{action.description}</p>
                                    </div>
                                    <span className="text-xl text-indigo-600 group-hover:translate-x-1 transition">→</span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <footer className="text-center text-sm text-slate-400 py-5 border-t border-slate-200">
                        Made with 💜 for better learning · StudyNest
                    </footer>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
