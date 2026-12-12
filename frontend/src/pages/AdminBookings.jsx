
import { useEffect, useMemo, useState } from 'react';

import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { useToast } from '../components/toastContext';

import {
    getAllBookings,
    getUsersForAdmin,
    getRooms,
    createBooking,
} from '../services/api';

const formatDate = (date) =>
    new Date(String(date).slice(0, 10) + 'T00:00:00')
        .toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });

const formatTime = (time) =>
    time ? String(time).slice(0, 5) : '-';

const initialForm = {
    userId: '',
    roomId: '',
    date: '',
    startTime: '',
    endTime: '',
};

function AdminBookings() {
    const toast = useToast();

    const [bookings, setBookings] = useState([]);
    const [students, setStudents] = useState([]);
    const [rooms, setRooms] = useState([]);

    const [loading, setLoading] = useState(true);
    const [formLoading, setFormLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');

    const [form, setForm] = useState(initialForm);

    const loadBookings = async () => {
        const data = await getAllBookings();
        setBookings(data.bookings || []);
    };

    useEffect(() => {
        const loadPageData = async () => {
            try {
                const [bookingData, studentData, roomData] =
                    await Promise.all([
                        getAllBookings(),
                        getUsersForAdmin(),
                        getRooms(),
                    ]);

                setBookings(bookingData.bookings || []);
                setStudents(studentData.users || []);
                setRooms(
                    (roomData.rooms || []).filter(
                        (room) => room.is_active !== false
                    )
                );
            } catch (error) {
                toast(
                    error.message || 'Failed to load admin data',
                    'error'
                );
            } finally {
                setLoading(false);
            }
        };

        loadPageData();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleBooking = async (e) => {
        e.preventDefault();

        if (
            !form.userId ||
            !form.roomId ||
            !form.date ||
            !form.startTime ||
            !form.endTime
        ) {
            toast('Please complete all booking fields', 'error');
            return;
        }

        if (form.startTime >= form.endTime) {
            toast('End time must be after start time', 'error');
            return;
        }

        setFormLoading(true);

        try {
            await createBooking({
                userId: Number(form.userId),
                roomId: Number(form.roomId),
                date: form.date,
                startTime: form.startTime,
                endTime: form.endTime,
            });

            toast('Booking created successfully for the student!', 'success');

            setForm(initialForm);

            await loadBookings();
        } catch (error) {
            toast(
                error.message || 'Failed to create booking',
                'error'
            );
        } finally {
            setFormLoading(false);
        }
    };

    const visible = useMemo(
        () =>
            bookings.filter((booking) => {
                const text = `${booking.user_name} ${booking.user_email} ${booking.room_name}`.toLowerCase();

                return (
                    text.includes(search.toLowerCase()) &&
                    (status === 'all' || booking.status === status)
                );
            }),
        [bookings, search, status]
    );

    const count = (value) =>
        bookings.filter((booking) => booking.status === value).length;

    const inputClass =
        'w-full bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400';

    return (
        <div className="min-h-screen bg-[#F5F6FC]">
            <Navbar />

            <main className="min-h-screen lg:ml-64 lg:w-[calc(100%-256px)] px-4 sm:px-6 xl:px-8 pt-24 lg:pt-10 pb-10">

                <p className="text-sm font-bold text-indigo-600 uppercase tracking-wider">
                    Administration
                </p>

                <h1 className="text-3xl font-extrabold text-[#172044] mt-2">
                    All Bookings
                </h1>

                <p className="text-slate-500 mt-2 mb-8">
                    Monitor room reservations across StudyNest.
                </p>

                {/* ADMIN BOOKING FORM */}
                <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7 mb-8">

                    <h2 className="text-xl font-extrabold text-[#172044] mb-2">
                        Book a Room for a Student
                    </h2>

                    <p className="text-sm text-slate-500 mb-6">
                        Select a registered student and create a booking on their behalf.
                    </p>

                    <form onSubmit={handleBooking} className="space-y-5">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Select Student
                                </label>

                                <select
                                    name="userId"
                                    value={form.userId}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                >
                                    <option value="">Choose a student</option>

                                    {students.map((student) => (
                                        <option
                                            key={student.id}
                                            value={student.id}
                                        >
                                            {student.name} ({student.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Select Room
                                </label>

                                <select
                                    name="roomId"
                                    value={form.roomId}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                >
                                    <option value="">Choose a room</option>

                                    {rooms.map((room) => (
                                        <option
                                            key={room.id}
                                            value={room.id}
                                        >
                                            {room.name} — Capacity {room.capacity}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Booking Date
                                </label>

                                <input
                                    type="date"
                                    name="date"
                                    value={form.date}
                                    onChange={handleChange}
                                    min={new Date().toISOString().slice(0, 10)}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Start Time
                                </label>

                                <input
                                    type="time"
                                    name="startTime"
                                    value={form.startTime}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    End Time
                                </label>

                                <input
                                    type="time"
                                    name="endTime"
                                    value={form.endTime}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={formLoading}
                            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold px-7 py-3 rounded-xl transition"
                        >
                            {formLoading ? 'Creating Booking...' : 'Create Student Booking'}
                        </button>

                    </form>
                </section>

                {/* STATISTICS */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

                    <StatCard
                        label="Total Bookings"
                        value={bookings.length}
                        icon="📚"
                        loading={loading}
                    />

                    <StatCard
                        label="Active"
                        value={count('active')}
                        icon="✓"
                        color="bg-emerald-100"
                        loading={loading}
                    />

                    <StatCard
                        label="Cancelled"
                        value={count('cancelled')}
                        icon="✕"
                        color="bg-red-100"
                        loading={loading}
                    />

                </section>

                {/* SEARCH AND FILTER */}
                <div className="flex flex-col sm:flex-row gap-3 mb-5">

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by student, email or room..."
                        className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        <option value="all">All statuses</option>
                        <option value="active">Active</option>
                        <option value="cancelled">Cancelled</option>
                    </select>

                </div>

                {/* BOOKINGS TABLE */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

                    {loading ? (
                        <div className="p-6 space-y-3">
                            {[1, 2, 3, 4].map((number) => (
                                <div
                                    key={number}
                                    className="h-12 bg-slate-100 rounded-lg animate-pulse"
                                />
                            ))}
                        </div>
                    ) : visible.length === 0 ? (
                        <div className="py-16 text-center">
                            <div className="text-4xl mb-3">🗂️</div>

                            <h3 className="font-bold text-slate-700">
                                No bookings found
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                Try a different search or status filter.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full text-left text-sm min-w-[700px]">

                                <thead className="bg-slate-50 border-b border-slate-100 text-xs uppercase text-slate-500 tracking-wider">
                                    <tr>
                                        {['Student', 'Room', 'Date', 'Time', 'Status'].map((heading) => (
                                            <th
                                                key={heading}
                                                className="px-6 py-4 font-bold"
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {visible.map((booking) => (
                                        <tr
                                            key={booking.id}
                                            className="hover:bg-slate-50/70 transition"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">

                                                    <span className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                                                        {booking.user_name?.charAt(0)?.toUpperCase() || '?'}
                                                    </span>

                                                    <div>
                                                        <p className="font-bold text-slate-800">
                                                            {booking.user_name || 'Unknown'}
                                                        </p>

                                                        <p className="text-xs text-slate-500">
                                                            {booking.user_email}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-slate-800">
                                                    {booking.room_name}
                                                </p>

                                                <p className="text-xs capitalize text-slate-500">
                                                    {booking.room_type} · Capacity {booking.capacity}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                                                {formatDate(booking.booking_date)}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                                                {formatTime(booking.start_time)} – {formatTime(booking.end_time)}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${booking.status === 'active'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

                <p className="text-xs text-slate-400 mt-4">
                    Showing {visible.length} of {bookings.length} bookings
                </p>

            </main>
        </div>
    );
}

export default AdminBookings;

