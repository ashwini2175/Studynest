// Shared split-screen layout for Login and Register
function AuthLayout({ title, subtitle, children, footer }) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-[#F5F6FC]">

            {/* Brand panel (desktop only) */}
            <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#101936] via-[#3430A8] to-[#8276F2] text-white p-12">
                <p className="text-3xl font-extrabold">📚 Study<span className="text-indigo-300">Nest</span></p>

                <div>
                    <h2 className="text-4xl font-extrabold leading-tight">
                        Your space.<br />Your focus.<br />Your success.
                    </h2>
                    <p className="text-indigo-100 mt-5 max-w-md">
                        Find a quiet room, reserve it in seconds, and make every study session count.
                    </p>

                    <ul className="mt-8 space-y-3 text-sm text-indigo-50">
                        {['Real-time room availability', 'Instant booking & easy cancellation', 'Built-in focus timer'].map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-xs text-indigo-200">© {new Date().getFullYear()} StudyNest</p>
            </div>

            {/* Form panel */}
            <div className="flex items-center justify-center px-4 py-10">
                <div className="bg-white w-full max-w-md p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100">
                    <p className="lg:hidden text-2xl font-extrabold text-indigo-600 text-center mb-6">📚 StudyNest</p>

                    <h1 className="text-3xl font-extrabold text-[#172044]">{title}</h1>
                    <p className="text-slate-500 mt-2 mb-8">{subtitle}</p>

                    {children}

                    <p className="text-center text-sm text-slate-600 mt-8">{footer}</p>
                </div>
            </div>
        </div>
    );
}

export default AuthLayout;
