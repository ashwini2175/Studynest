
const express = require('express');
const router = express.Router();

const protect = require('../middleware/auth.middleware');
const requireAdmin = require('../middleware/admin.middleware');

const {
    checkAvailability,
    createBooking,
    getMyBookings,
    cancelBooking,
    getAllBookings,
    getUsersForAdmin
} = require('../controllers/bookings.controller');

// Public availability check
router.get('/availability', checkAvailability);

// All remaining routes require authentication
router.use(protect);

// Admin-only: get students for booking dropdown
router.get('/users', requireAdmin, getUsersForAdmin);

// User and admin booking operations
router.post('/', createBooking);
router.get('/my', getMyBookings);
router.patch('/:id/cancel', cancelBooking);

// Admin-only: view all bookings
router.get('/all', requireAdmin, getAllBookings);

module.exports = router;

