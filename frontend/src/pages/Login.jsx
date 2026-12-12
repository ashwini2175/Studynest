import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

const inputClass = 'w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 transition';

function Login() {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await login(formData);
            navigate(response.user.role === 'admin' ? '/admin' : '/dashboard');
        } catch (err) {
            setError(err.message || 'Login failed');
        }
    };

    return (
        <AuthLayout
            title="Welcome back 👋"
            subtitle="Login to continue to your workspace."
            footer={<>New to StudyNest? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Create an account</Link></>}
        >
            {error && (
                <p role="alert" className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl mb-5 text-sm font-medium">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block text-sm font-semibold text-slate-700">
                    Email Address
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className={`${inputClass} mt-2 font-normal`}
                    />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                    Password
                    <div className="relative mt-2">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                            className={`${inputClass} pr-16 font-normal`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-indigo-600 hover:text-indigo-800"
                        >
                            {showPassword ? 'HIDE' : 'SHOW'}
                        </button>
                    </div>
                </label>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-700 hover:-translate-y-0.5 shadow-lg shadow-indigo-200 disabled:opacity-60 disabled:transform-none transition-all"
                >
                    {loading ? 'Logging in...' : 'Login →'}
                </button>
            </form>
        </AuthLayout>
    );
}

export default Login;
