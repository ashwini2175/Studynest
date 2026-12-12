import { Link } from 'react-router-dom';

const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

function DashboardHero({ user }) {
    return (
        <>
            <header className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <p className="text-sm text-indigo-500 font-semibold">WELCOME BACK 👋</p>
                    <h1 className="text-3xl font-extrabold text-[#172044] mt-2">
                        {greeting()}, {user?.name?.split(' ')[0] || 'Student'}!
                    </h1>
                    <p className="text-slate-500 mt-2">Ready to make today productive?</p>
                </div>
                <div className="bg-white rounded-2xl p-3 flex items-center gap-3 shadow-sm">
                    <div className="w-11 h-11 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div>
                        <p className="font-bold text-sm">{user?.name}</p>
                        <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
                    </div>
                </div>
            </header>



            <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#3430A8] to-[#8276F2] text-white shadow-xl">
                <span className="text-xs font-bold tracking-widest text-indigo-100">
                    YOUR SPACE. YOUR FOCUS. YOUR SUCCESS.
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                    Make today a productive one.
                </h2>
                <p className="text-indigo-100 mt-3 max-w-xl">
                    Discover comfortable study spaces and book the perfect room for your next session.
                </p>
                <Link to="/rooms" className="group inline-flex items-center gap-3 mt-6 px-6 py-3 bg-white text-indigo-700 rounded-xl font-bold hover:-translate-y-0.5 transition">
                    Explore Rooms <span className="group-hover:translate-x-1 transition">→</span>
                </Link>
            </section>
        </>
    );
}

export default DashboardHero;
