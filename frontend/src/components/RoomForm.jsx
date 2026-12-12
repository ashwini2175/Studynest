
const inputClass = 'w-full border border-slate-200 rounded-xl px-4 py-3 mt-2 font-normal outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 transition bg-white';

const roomTypes = [
    { value: 'room', label: 'Study Room' },
    { value: 'desk', label: 'Study Desk' },
    { value: 'hall', label: 'Study Hall' },
    { value: 'cubicle', label: 'Study Cubicle' },
    { value: 'computer_lab', label: 'Computer Lab' },
    { value: 'discussion_room', label: 'Discussion Room' },
    { value: 'reading_area', label: 'Reading Area' },
];

// Add / edit room form (controlled by AdminDashboard)
function RoomForm({ formData, editing, saving, onChange, onSubmit, onReset }) {
    return (
        <section className={`bg-white rounded-2xl border shadow-sm p-5 sm:p-7 mb-8 transition ${editing ? 'border-indigo-300 ring-4 ring-indigo-50' : 'border-slate-100'}`}>
            <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-xl">
                    {editing ? '✏️' : '＋'}
                </div>
                <div>
                    <h2 className="text-xl font-extrabold text-[#172044]">
                        {editing ? 'Update Room' : 'Add New Room'}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        {editing ? 'Modify the selected room details.' : 'Create a new study space in StudyNest.'}
                    </p>
                </div>
            </div>

            <form onSubmit={onSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <label className="block text-sm font-semibold text-slate-700">
                        Room Name
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={onChange}
                            placeholder="Example: Room 104"
                            required
                            maxLength={60}
                            className={inputClass}
                        />
                    </label>

                    <label className="block text-sm font-semibold text-slate-700">
                        Capacity
                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={onChange}
                            placeholder="Enter capacity"
                            min="1"
                            max="500"
                            required
                            className={inputClass}
                        />
                    </label>

                    <label className="block text-sm font-semibold text-slate-700">
                        Room Type
                        <select
                            name="type"
                            value={formData.type}
                            onChange={onChange}
                            className={inputClass}
                            required
                        >
                            {roomTypes.map((type) => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="flex flex-wrap gap-3 mt-7">
                    <button
                        type="submit"
                        disabled={saving}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-60 transition"
                    >
                        {saving ? 'Saving...' : editing ? 'Update Room' : '+ Add Room'}
                    </button>

                    {editing && (
                        <button
                            type="button"
                            onClick={onReset}
                            disabled={saving}
                            className="border border-slate-200 text-slate-600 px-6 py-3 rounded-xl font-semibold hover:bg-slate-50 transition"
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

export default RoomForm;
