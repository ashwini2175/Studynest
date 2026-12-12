export const parseDate = (value) => {
    const [y, m, d] = String(value).slice(0, 10).split('-');
    return new Date(Number(y), Number(m) - 1, Number(d));
};

export const formatDate = (value) =>
    parseDate(value).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
export const formatTime = (value) => String(value).slice(0, 5);

// Backend stores 'active' / 'cancelled'
export const isCancelled = (b) => b.status?.toLowerCase() === 'cancelled';
export const isUpcoming = (b) =>
    !isCancelled(b) && parseDate(b.booking_date) >= new Date(new Date().setHours(0, 0, 0, 0));

export const initialBooking = { booking_date: '', start_time: '', end_time: '' };

export const bookingFields = [
    { name: 'booking_date', label: 'Booking Date', type: 'date' },
    { name: 'start_time', label: 'Start Time', type: 'time' },
    { name: 'end_time', label: 'End Time', type: 'time' },
];

export const quickSlots = [['09:00', '11:00'], ['11:00', '13:00'], ['14:00', '16:00'], ['16:00', '18:00']];

export const getToday = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
