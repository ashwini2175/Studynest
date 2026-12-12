
const pool = require('../config/db');

// GET ALL ACTIVE ROOMS
const getRooms = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT id, name, capacity, type, is_active
             FROM rooms
             WHERE is_active = true
             ORDER BY id`
        );

        res.status(200).json({
            rooms: result.rows
        });

    } catch (error) {
        next(error);
    }
};

// CREATE ROOM (ADMIN)
const createRoom = async (req, res, next) => {
    try {
        const { name, capacity, type } = req.body;

        if (
            typeof name !== 'string' ||
            !name.trim() ||
            !Number.isInteger(capacity) ||
            capacity <= 0 ||
            typeof type !== 'string' ||
            !type.trim()
        ) {
            return res.status(400).json({
                message: 'Valid name, positive capacity and type are required'
            });
        }

        const result = await pool.query(
            `INSERT INTO rooms (name, capacity, type, is_active)
             VALUES ($1, $2, $3, true)
             RETURNING *`,
            [name.trim(), capacity, type.trim()]
        );

        res.status(201).json({
            message: 'Room created successfully',
            room: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE ROOM (ADMIN)
const updateRoom = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, capacity, type } = req.body;

        if (!/^[1-9]\d*$/.test(String(id))) {
            return res.status(400).json({
                message: 'Invalid room ID'
            });
        }

        const updates = [];
        const values = [];
        let index = 1;

        if (name !== undefined) {
            if (typeof name !== 'string' || !name.trim()) {
                return res.status(400).json({
                    message: 'Room name must be valid'
                });
            }

            updates.push(`name = $${index++}`);
            values.push(name.trim());
        }

        if (capacity !== undefined) {
            if (!Number.isInteger(capacity) || capacity <= 0) {
                return res.status(400).json({
                    message: 'Capacity must be a positive integer'
                });
            }

            updates.push(`capacity = $${index++}`);
            values.push(capacity);
        }

        if (type !== undefined) {
            if (typeof type !== 'string' || !type.trim()) {
                return res.status(400).json({
                    message: 'Room type must be valid'
                });
            }

            updates.push(`type = $${index++}`);
            values.push(type.trim());
        }

        if (updates.length === 0) {
            return res.status(400).json({
                message: 'Provide at least one field to update'
            });
        }

        values.push(id);

        const result = await pool.query(
            `UPDATE rooms
             SET ${updates.join(', ')}
             WHERE id = $${index}
             AND is_active = true
             RETURNING *`,
            values
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Active room not found'
            });
        }

        res.status(200).json({
            message: 'Room updated successfully',
            room: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

// DEACTIVATE ROOM (ADMIN)
const deactivateRoom = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(String(id))) {
            return res.status(400).json({
                message: 'Invalid room ID'
            });
        }

        const result = await pool.query(
            `UPDATE rooms
             SET is_active = false
             WHERE id = $1
             AND is_active = true
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Active room not found'
            });
        }

        res.status(200).json({
            message: 'Room deactivated successfully',
            room: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getRooms,
    createRoom,
    updateRoom,
    deactivateRoom
};
