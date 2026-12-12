
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get saved authentication token
const getToken = () => {
    return localStorage.getItem('token');
};

// Common API request function
const apiRequest = async (endpoint, options = {}) => {
    const token = getToken();

    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
};

// Authentication APIs
export const registerUser = (userData) => {
    return apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    });
};

export const loginUser = (credentials) => {
    return apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    });
};

// Room APIs
export const getRooms = () => {
    return apiRequest('/rooms');
};

export const createRoom = (roomData) => {
    return apiRequest('/rooms', {
        method: 'POST',
        body: JSON.stringify(roomData),
    });
};

export const updateRoom = (id, roomData) => {
    return apiRequest(`/rooms/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(roomData),
    });
};

export const deactivateRoom = (id) => {
    return apiRequest(`/rooms/${id}/deactivate`, {
        method: 'PATCH',
    });
};

// Booking APIs
export const checkAvailability = (params) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/bookings/availability?${query}`);
};

export const createBooking = (bookingData) => {
    return apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData),
    });
};

export const getMyBookings = () => {
    return apiRequest('/bookings/my');
};

export const cancelBooking = (id) => {
    return apiRequest(`/bookings/${id}/cancel`, {
        method: 'PATCH',
    });
};

// Admin: Get all bookings with user details
export const getAllBookings = () => {
    return apiRequest('/bookings/all');
};

// Admin: Get registered students for booking
export const getUsersForAdmin = () => {
    return apiRequest('/bookings/users');
};
