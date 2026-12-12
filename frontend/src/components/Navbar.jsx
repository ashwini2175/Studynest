
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: '⌂' },
        { name: 'Study Rooms', path: '/rooms', icon: '▦' },
        { name: 'My Bookings', path: '/my-bookings', icon: '▣' },
    ];

    if (user?.role === 'admin') {
        links.push({ name: 'Admin Panel', path: '/admin', icon: '⚙' });
        links.push({ name: 'All Bookings', path: '/admin/bookings', icon: '☰' });
    }

    return (
        <>
            {/* Mobile top bar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#101936] text-white px-5 py-4 flex justify-between items-center shadow-lg">
                <Link to="/dashboard" className="text-xl font-bold">
                    📚 StudyNest
                </Link>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-2xl"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Mobile backdrop */}
            {menuOpen && (
                <div
                    onClick={() => setMenuOpen(false)}
                    className="lg:hidden fixed inset-0 bg-black/50 z-40"
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#101936] text-white flex flex-col justify-between px-5 py-7 shadow-xl transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                }`}>

                <div>
                    <Link
                        to="/dashboard"
                        className="text-3xl font-extrabold tracking-tight block px-3 mb-12"
                    >
                        📚 Study<span className="text-indigo-400">Nest</span>
                    </Link>

                    <p className="text-xs uppercase tracking-widest text-slate-500 px-4 mb-4">
                        Workspace
                    </p>

                    <nav className="space-y-2">
                        {links.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium transition-all duration-200 ${isActive
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                    }`
                                }
                            >
                                <span className="text-xl">{link.icon}</span>
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div>
                    <div className="bg-[#1B2949] border border-slate-700/50 rounded-2xl p-4 mb-5">
                        <div className="text-2xl mb-2">🎓</div>
                        <p className="font-semibold text-sm">Study Smart,</p>
                        <p className="font-semibold text-sm text-indigo-300">
                            Achieve More!
                        </p>
                        <p className="text-xs text-slate-400 mt-2">
                            Your space. Your focus. Your success.
                        </p>
                    </div>

                    <div className="border-t border-slate-700 pt-5">
                        <p className="text-sm font-semibold truncate">
                            {user?.name || 'StudyNest User'}
                        </p>
                        <p className="text-xs text-slate-400 capitalize mt-1">
                            {user?.role || 'Member'}
                        </p>

                        <button
                            onClick={handleLogout}
                            className="mt-4 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition"
                        >
                            <span>↪</span>
                            Logout
                        </button>
                    </div>
                </div>

            </aside>
        </>
    );
}

export default Navbar;
