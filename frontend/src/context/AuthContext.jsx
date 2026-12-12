
import { createContext, useContext, useState } from 'react';

import {
    registerUser as registerAPI,
    loginUser as loginAPI,
} from '../services/api';

const AuthContext = createContext(null);

// Custom hook to access authentication
export const useAuth = () => {
    return useContext(AuthContext);
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('user');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            localStorage.removeItem('user');
            return null;
        }
    });

    const [token, setToken] = useState(
        () => localStorage.getItem('token')
    );

    const [loading, setLoading] = useState(false);

    // REGISTER
    const register = async (userData) => {
        setLoading(true);

        try {
            const response = await registerAPI(userData);
            return response;
        } finally {
            setLoading(false);
        }
    };

    // LOGIN
    const login = async (credentials) => {
        setLoading(true);

        try {
            const response = await loginAPI(credentials);

            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));

            setToken(response.token);
            setUser(response.user);

            return response;
        } finally {
            setLoading(false);
        }
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setToken(null);
        setUser(null);
    };

    const value = {
        user,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        register,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
