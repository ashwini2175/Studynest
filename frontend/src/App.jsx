
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookings from './pages/AdminBookings';
import { ToastProvider } from './components/Toast';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ToastProvider>

                <Routes>

                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Student and authenticated user routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/rooms" element={<Rooms />} />
                        <Route path="/my-bookings" element={<MyBookings />} />
                    </Route>

                    {/* Admin-only route */}
                    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/admin/bookings" element={<AdminBookings />} />
                    </Route>

                    {/* Default route */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />

                    {/* Unknown routes */}
                    <Route path="*" element={<Navigate to="/" replace />} />

                </Routes>

                            </ToastProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
