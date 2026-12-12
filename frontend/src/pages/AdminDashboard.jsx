import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import RoomForm from '../components/RoomForm';
import RoomTable from '../components/RoomTable';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../components/toastContext';
import { getRooms, createRoom, updateRoom, deactivateRoom } from '../services/api';

const initialForm = { name: '', capacity: '', type: 'room' };

function AdminDashboard() {
    const toast = useToast();
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [target, setTarget] = useState(null);
    const [deactivating, setDeactivating] = useState(false);

    const fetchRooms = async () => {
        try {
            const response = await getRooms();
            setRooms(response.rooms || []);
        } catch (err) {
            toast(err.message || 'Failed to load rooms', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchRooms(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const activeCount = rooms.filter((r) => r.is_active).length;
    const totalCapacity = rooms.reduce((sum, r) => sum + Number(r.capacity || 0), 0);

    const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleReset = () => { setFormData(initialForm); setEditingId(null); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const roomData = { ...formData, capacity: Number(formData.capacity) };
            if (editingId) await updateRoom(editingId, roomData);
            else await createRoom(roomData);

            toast(editingId ? 'Room updated successfully!' : 'New room added successfully!', 'success');
            handleReset();
            await fetchRooms();
        } catch (err) {
            toast(err.message || 'Unable to save room', 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (room) => {
        setEditingId(room.id);
        setFormData({ name: room.name, capacity: room.capacity, type: room.type });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeactivate = async () => {
        setDeactivating(true);
        try {
            await deactivateRoom(target.id);
            toast(`${target.name} deactivated.`, 'success');
            setTarget(null);
            await fetchRooms();
        } catch (err) {
            toast(err.message || 'Unable to deactivate room', 'error');
        } finally {
            setDeactivating(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F6FC]">
            <Navbar />

            <main className="lg:ml-64 lg:w-[calc(100%-256px)] min-h-screen px-4 sm:px-6 xl:px-8 pt-24 lg:pt-10 pb-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm font-bold text-indigo-600 uppercase tracking-wider">Administration</p>
                        <h1 className="text-3xl font-extrabold text-[#172044] mt-2">Admin Dashboard</h1>
                        <p className="text-slate-500 mt-2">Manage your StudyNest rooms and resources.</p>
                    </div>
                    <Link to="/admin/bookings" className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-indigo-700 transition w-fit">
                        View All Bookings →
                    </Link>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                    <StatCard label="Total Rooms" value={rooms.length} icon="🏢" loading={loading} />
                    <StatCard label="Active Rooms" value={activeCount} icon="✓" color="bg-emerald-100" loading={loading} />
                    <StatCard label="Inactive Rooms" value={rooms.length - activeCount} icon="⏸" color="bg-red-100" loading={loading} />
                    <StatCard label="Total Capacity" value={totalCapacity} icon="👥" color="bg-amber-100" loading={loading} />
                </section>

                <RoomForm formData={formData} editing={Boolean(editingId)} saving={saving}
                    onChange={handleChange} onSubmit={handleSubmit} onReset={handleReset} />

                <RoomTable rooms={rooms} loading={loading} editingId={editingId} onEdit={handleEdit} onDeactivate={setTarget} />
            </main>

            <ConfirmModal
                open={Boolean(target)}
                title="Deactivate this room?"
                message={`${target?.name} will no longer be available for students to book.`}
                confirmText="Deactivate"
                loading={deactivating}
                onConfirm={handleDeactivate}
                onCancel={() => setTarget(null)}
            />
        </div>
    );
}

export default AdminDashboard;
