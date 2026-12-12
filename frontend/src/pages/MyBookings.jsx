import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../components/toastContext';
import { getMyBookings, cancelBooking } from '../services/api';

import BookingCard from '../components/BookingCard';
import { formatDate, formatTime, isCancelled, isUpcoming } from '../utils/bookingUtils';

function MyBookings() {
    const toast = useToast();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [target, setTarget] = useState(null);
    const [cancelling, setCancelling] = useState(false);

    const fetchBookings = async () => {
        try {
            const response = await getMyBookings();
            setBookings(response.bookings || []);
        } catch (error) {
            toast(error.message || 'Failed to load bookings.', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchBookings(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const counts = useMemo(() => ({
        all: bookings.length,
        upcoming: bookings.filter(isUpcoming).length,
        cancelled: bookings.filter(isCancelled).length,
    }), [bookings]);

    const visible = bookings.filter((b) =>
        filter === 'all' || (filter === 'cancelled' ? isCancelled(b) : isUpcoming(b)));

    const handleCancel = async () => {
        setCancelling(true);
        try {
            const response = await cancelBooking(target.id);
            toast(response.message || 'Booking cancelled successfully!', 'success');
            setTarget(null);
            await fetchBookings();
        } catch (error) {
            toast(error.message || 'Unable to cancel booking.', 'error');
        } finally {
            setCancelling(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F6FC]">
            <Navbar />
            <main className="min-h-screen w-full lg:ml-64 lg:w-[calc(100%-256px)] pt-20 lg:pt-0">
                <div className="max-w-[1500px] mx-auto p-6 sm:p-8 space-y-8">

                    <header>
                        <p className="text-sm text-indigo-500 font-bold">YOUR RESERVATIONS</p>
                        <h1 className="text-3xl font-extrabold text-[#172044] mt-2">My Bookings</h1>
                        <p className="text-slate-500 mt-2">View and manage your study room reservations.</p>
                    </header>

                    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <StatCard label="Total Bookings" value={counts.all} icon="📚" loading={loading} />
                        <StatCard label="Upcoming" value={counts.upcoming} icon="✓" color="bg-emerald-100" loading={loading} />
                        <StatCard label="Cancelled" value={counts.cancelled} icon="✕" color="bg-red-100" loading={loading} />
                    </section>

                    <section>
                        <div className="flex flex-wrap justify-between items-center gap-4 mb-5">
                            <h2 className="text-xl font-extrabold text-[#172044]">Your Reservations</h2>
                            <div className="flex gap-2 bg-white p-1 rounded-xl border border-slate-100">
                                {['all', 'upcoming', 'cancelled'].map((value) => (
                                    <button key={value} onClick={() => setFilter(value)}
                                        className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition ${filter === value ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-indigo-50'}`}>
                                        {value} ({counts[value]})
                                    </button>
                                ))}
                            </div>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                                {[1, 2, 3].map((n) => <div key={n} className="h-64 bg-white rounded-2xl animate-pulse" />)}
                            </div>
                        ) : visible.length ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                                {visible.map((b) => (
                                    <BookingCard key={b.id} booking={b} onCancel={setTarget} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                                <div className="text-5xl mb-4">📅</div>
                                <h3 className="text-xl font-bold text-slate-800">No bookings found</h3>
                                <p className="text-slate-500 mt-2">{filter === 'all' ? "You haven't booked any study rooms yet." : `You don't have any ${filter} bookings.`}</p>
                                <Link to="/rooms" className="inline-block mt-5 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">Explore Study Rooms →</Link>
                            </div>
                        )}
                    </section>
                </div>
            </main>

            <ConfirmModal
                open={Boolean(target)}
                title="Cancel this booking?"
                message={target ? `${target.room_name} on ${formatDate(target.booking_date)}, ${formatTime(target.start_time)} – ${formatTime(target.end_time)}. This cannot be undone.` : ''}
                confirmText="Yes, cancel"
                loading={cancelling}
                onConfirm={handleCancel}
                onCancel={() => setTarget(null)}
            />
        </div>
    );
}

export default MyBookings;
