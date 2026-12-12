
const express = require('express');

const protect = require('../middleware/auth.middleware');
const authorizeAdmin = require('../middleware/admin.middleware');

const {
    getRooms,
    createRoom,
    updateRoom,
    deactivateRoom
} = require('../controllers/rooms.controller');

const router = express.Router();

// View active rooms (public)
router.get('/', getRooms);

// Admin-only room management
router.post('/', protect, authorizeAdmin, createRoom);
router.patch('/:id', protect, authorizeAdmin, updateRoom);
router.patch('/:id/deactivate', protect, authorizeAdmin, deactivateRoom);

module.exports = router;
