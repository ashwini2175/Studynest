import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import RoomCard from '../components/RoomCard';
import BookingPanel from '../components/BookingPanel';
import { useToast } from '../components/toastContext';
import { getRooms } from '../services/api';

const sorters = {
    name: (a, b) => a.name.localeCompare(b.name),
    capacity: (a, b) => b.capacity - a.capacity,
};

function Rooms() {
    const toast = useToast();
    const [searchParams, setSearchParams] = useSearchParams();
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('name');

    const selectedRoom = rooms.find((r) => String(r.id) === searchParams.get('roomId') && r.is_active);

    useEffect(() => {
        getRooms()
            .then((data) => setRooms(data.rooms || []))
            .catch((error) => toast(error.message || 'Failed to load rooms', 'error'))
            .finally(() => setLoading(false));
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const activeRooms = rooms.filter((r) => r.is_active);
    const roomTypes = [...new Set(activeRooms.map((r) => r.type))];

    const filteredRooms = activeRooms
        .filter((r) => r.name.toLowerCase().includes(search.toLowerCase()) && (filter === 'all' || r.type === filter))
        .sort(sorters[sort]);

    const inputClass = 'bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400';

    return (
        <div className="min-h-screen bg-[#F5F6FC]">
            <Navbar />

            <main className="min-h-screen w-full lg:ml-64 lg:w-[calc(100%-256px)] pt-20 lg:pt-0">
                <div className="max-w-[1500px] mx-auto p-6 sm:p-8 space-y-8">

                    <header>
                        <p className="text-sm text-indigo-500 font-bold">YOUR STUDY SPACE</p>
                        <h1 className="text-3xl font-extrabold text-[#172044] mt-2">Study Rooms</h1>
                        <p className="text-slate-500 mt-2">Discover and reserve your perfect study space.</p>
                    </header>

                    {selectedRoom && <BookingPanel key={selectedRoom.id} room={selectedRoom} onClose={() => setSearchParams({})} />}

                    <section className="flex flex-col sm:flex-row gap-3">
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search rooms by name..." className={`flex-1 ${inputClass}`} />
                        <select value={filter} onChange={(e) => setFilter(e.target.value)} className={`${inputClass} capitalize`}>
                            <option value="all">All room types</option>
                            {roomTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                        </select>
                        <select value={sort} onChange={(e) => setSort(e.target.value)} className={inputClass} aria-label="Sort rooms">
                            <option value="name">Sort: Name</option>
                            <option value="capacity">Sort: Largest first</option>
                        </select>
                    </section>

                    <div className="flex justify-between items-center">
                        <h2 className="font-bold text-xl text-[#172044]">Explore Rooms</h2>
                        <span className="text-sm text-slate-500">{filteredRooms.length} rooms found</span>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                            {[1, 2, 3].map((n) => <div key={n} className="h-72 bg-white rounded-2xl animate-pulse" />)}
                        </div>
                    ) : filteredRooms.length ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                            {filteredRooms.map((room) => <RoomCard key={room.id} room={room} />)}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl p-12 text-center">
                            <p className="text-4xl mb-3">🔎</p>
                            <h3 className="font-bold text-lg text-slate-700">No rooms found</h3>
                            <p className="text-sm text-slate-500 mt-2">Try another search or room type.</p>
                            <button onClick={() => { setSearch(''); setFilter('all'); }} className="text-indigo-600 font-bold mt-4 hover:underline">Clear filters</button>
                        </div>
                    )}

                    <footer className="text-center text-sm text-slate-400 border-t border-slate-200 pt-6">
                        Find your focus. Make every session count. 💜
                    </footer>
                </div>
            </main>
        </div>
    );
}

export default Rooms;
