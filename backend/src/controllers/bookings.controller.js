
const pool = require('../config/db');


// VALIDATE DATE
const isValidDate = (date) => {
    if (
        typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        return false;
    }

    const [year, month, day] = date.split('-').map(Number);

    const parsed = new Date(
        Date.UTC(year, month - 1, day)
    );

    return (
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day
    );
};


// VALIDATE TIME
const isValidTime = (time) => {
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
};

// CHECK AVAILABILITY
const checkAvailability = async (req, res, next) => {
    try {
        const { roomId, date, startTime, endTime } = req.query;

        if (!roomId || !date || !startTime || !endTime) {
            return res.status(400).json({
                message: 'Room ID, date, start time and end time are required'
            });
        }

        if (
            !/^[1-9]\d*$/.test(String(roomId)) ||
            !isValidDate(date) ||
            !isValidTime(startTime) ||
            !isValidTime(endTime) ||
            startTime >= endTime
        ) {
            return res.status(400).json({
                message: 'Invalid room, date or time range'
            });
        }

        const room = await pool.query(
            `SELECT id FROM rooms
             WHERE id = $1 AND is_active = true`,
            [roomId]
        );

        if (room.rows.length === 0) {
            return res.status(404).json({
                message: 'Room not found or inactive'
            });
        }

        const conflict = await pool.query(
            `SELECT id
             FROM bookings
             WHERE room_id = $1
             AND booking_date = $2
             AND status = 'active'
             AND start_time < $4::time
             AND end_time > $3::time`,
            [roomId, date, startTime, endTime]
        );

        return res.status(200).json({
            available: conflict.rows.length === 0
        });

    } catch (error) {
        next(error);
    }
};

// CREATE BOOKING
const createBooking = async (req, res, next) => {
    let client;
    let transactionStarted = false;

    try {
        const { roomId, date, startTime, endTime, userId } = req.body;

        if (!roomId || !date || !startTime || !endTime) {
            return res.status(400).json({
                message: 'All booking fields are required'
            });
        }

        if (
            !/^[1-9]\d*$/.test(String(roomId)) ||
            !isValidDate(date) ||
            !isValidTime(startTime) ||
            !isValidTime(endTime) ||
            startTime >= endTime
        ) {
            return res.status(400).json({
                message: 'Invalid room, date or time range'
            });
        }

        // Users can only book for themselves.
        // Admins can optionally select a student.
        let bookingUserId = req.user.id;

        if (
            req.user.role === 'admin' &&
            userId !== undefined &&
            userId !== null &&
            userId !== ''
        ) {
            if (!/^[1-9]\d*$/.test(String(userId))) {
                return res.status(400).json({
                    message: 'Invalid student ID'
                });
            }

            const selectedUser = await pool.query(
                `SELECT id
                 FROM users
                 WHERE id = $1 AND role = 'user'`,
                [userId]
            );

            if (selectedUser.rows.length === 0) {
                return res.status(404).json({
                    message: 'Selected student not found'
                });
            }

            bookingUserId = selectedUser.rows[0].id;
        }

        client = await pool.connect();

        await client.query('BEGIN');
        transactionStarted = true;

        const lockKey = `${roomId}:${date}`;

        await client.query(
            'SELECT pg_advisory_xact_lock(hashtext($1)::bigint)',
            [lockKey]
        );

        const room = await client.query(
            `SELECT id FROM rooms
             WHERE id = $1 AND is_active = true`,
            [roomId]
        );

        if (room.rows.length === 0) {
            await client.query('ROLLBACK');
            transactionStarted = false;

            return res.status(404).json({
                message: 'Room not found or inactive'
            });
        }

        const conflict = await client.query(
            `SELECT id
             FROM bookings
             WHERE room_id = $1
             AND booking_date = $2
             AND status = 'active'
             AND start_time < $4::time
             AND end_time > $3::time`,
            [roomId, date, startTime, endTime]
        );

        if (conflict.rows.length > 0) {
            await client.query('ROLLBACK');
            transactionStarted = false;

            return res.status(409).json({
                message: 'This room is already booked for the selected time'
            });
        }

        const result = await client.query(
            `INSERT INTO bookings
             (user_id, room_id, booking_date, start_time, end_time, status)
             VALUES ($1, $2, $3, $4, $5, 'active')
             RETURNING *`,
            [bookingUserId, roomId, date, startTime, endTime]
        );

        await client.query('COMMIT');
        transactionStarted = false;

        return res.status(201).json({
            message: 'Booking created successfully',
            booking: result.rows[0]
        });

    } catch (error) {
        if (client && transactionStarted) {
            try {
                await client.query('ROLLBACK');
            } catch (rollbackError) {
                console.error('Rollback error:', rollbackError);
            }
        }

        next(error);

    } finally {
        if (client) {
            client.release();
        }
    }
};

// GET MY BOOKINGS
const getMyBookings = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT
                b.id,
                b.user_id,
                b.room_id,
                r.name AS room_name,
                r.type AS room_type,
                r.capacity,
                b.booking_date,
                b.start_time,
                b.end_time,
                b.status,
                b.created_at
             FROM bookings b
             JOIN rooms r ON r.id = b.room_id
             WHERE b.user_id = $1
             ORDER BY b.booking_date DESC, b.start_time DESC`,
            [req.user.id]
        );

        return res.status(200).json({
            bookings: result.rows
        });

    } catch (error) {
        next(error);
    }
};

// CANCEL OWN BOOKING
const cancelBooking = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(String(id))) {
            return res.status(400).json({
                message: 'Invalid booking ID'
            });
        }

        const result = await pool.query(
            `UPDATE bookings
             SET status = 'cancelled'
             WHERE id = $1
             AND user_id = $2
             AND status = 'active'
             RETURNING *`,
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Active booking not found'
            });
        }

        return res.status(200).json({
            message: 'Booking cancelled successfully',
            booking: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};

// ADMIN: GET ALL BOOKINGS
const getAllBookings = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT
                b.id,
                b.user_id,
                u.name AS user_name,
                u.email AS user_email,
                b.room_id,
                r.name AS room_name,
                r.type AS room_type,
                r.capacity,
                b.booking_date,
                b.start_time,
                b.end_time,
                b.status,
                b.created_at
             FROM bookings b
             JOIN users u ON u.id = b.user_id
             JOIN rooms r ON r.id = b.room_id
             ORDER BY b.booking_date DESC, b.start_time DESC`
        );

        return res.status(200).json({
            bookings: result.rows
        });

    } catch (error) {
        next(error);
    }
};
// GET USERS FOR ADMIN BOOKING
const getUsersForAdmin = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT id, name, email
             FROM users
             WHERE role = 'user'
             ORDER BY name ASC`
        );

        return res.status(200).json({
            users: result.rows
        });

    } catch (error) {
        next(error);
    }
};

// EXPORT CONTROLLER FUNCTIONS
module.exports = {
    checkAvailability,
    createBooking,
    getMyBookings,
    cancelBooking,
    getAllBookings,
    getUsersForAdmin
};


