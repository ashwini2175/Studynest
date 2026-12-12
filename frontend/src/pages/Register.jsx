import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/toastContext';

const inputClass = 'w-full border border-slate-200 rounded-xl px-4 py-3 mt-2 font-normal outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 transition';

// Simple password strength score (0-4)
const getStrength = (pw) =>
    [pw.length >= 8, /[A-Z]/.test(pw), /\d/.test(pw), /[^A-Za-z0-9]/.test(pw)].filter(Boolean).length;

const levels = [
    { label: 'Too weak', color: 'bg-red-500' },
    { label: 'Weak', color: 'bg-red-500' },
    { label: 'Fair', color: 'bg-amber-500' },
    { label: 'Good', color: 'bg-emerald-400' },
    { label: 'Strong', color: 'bg-emerald-600' },
];

function Register() {
    const { register, loading } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    const strength = getStrength(formData.password);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await register(formData);
            toast('Account created! Please login.', 'success');
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Registration failed');
        }
    };

    return (
        <AuthLayout
            title="Create account ✨"
            subtitle="Join StudyNest and book your perfect study space."
            footer={<>Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Login</Link></>}
        >
            {error && (
                <p role="alert" className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl mb-5 text-sm font-medium">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block text-sm font-semibold text-slate-700">
                    Full Name
                    <input type="text" name="name" value={formData.name} onChange={handleChange}
                        placeholder="Your full name" autoComplete="name" required className={inputClass} />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                    Email Address
                    <input type="email" name="email" value={formData.email} onChange={handleChange}
                        placeholder="you@example.com" autoComplete="email" required className={inputClass} />
                </label>

                <div>
                    <label className="block text-sm font-semibold text-slate-700">
                        Password
                        <input type="password" name="password" value={formData.password} onChange={handleChange}
                            placeholder="Minimum 8 characters" autoComplete="new-password" required minLength={8} className={inputClass} />
                    </label>

                    {formData.password && (
                        <div className="mt-3">
                            <div className="flex gap-1.5">
                                {[1, 2, 3, 4].map((bar) => (
                                    <div key={bar} className={`h-1.5 flex-1 rounded-full transition-colors ${bar <= strength ? levels[strength].color : 'bg-slate-200'}`} />
                                ))}
                            </div>
                            <p className="text-xs text-slate-500 mt-1.5">
                                Strength: <strong>{levels[strength].label}</strong> · use 8+ chars, a capital, a number and a symbol
                            </p>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-700 hover:-translate-y-0.5 shadow-lg shadow-indigo-200 disabled:opacity-60 disabled:transform-none transition-all"
                >
                    {loading ? 'Creating Account...' : 'Create Account →'}
                </button>
            </form>
        </AuthLayout>
    );
}

export default Register;
