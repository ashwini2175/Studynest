
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./src/config/db');

// Import routes
const authRoutes = require('./src/routes/auth.routes');
const roomsRoutes = require('./src/routes/rooms.routes');
const bookingsRoutes = require('./src/routes/bookings.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to StudyNest API'
    });
});

// Database health check
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.json({
            message: 'Database connected successfully'
        });
    } catch (error) {
        console.error('Database health error:', error);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomsRoutes);
app.use('/api/bookings', bookingsRoutes);

// Start server
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing from environment variables');
}

app.listen(PORT, () => {
    console.log(`StudyNest server running on port ${PORT}`);
});
