require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./src/config/db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/rooms', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM rooms WHERE is_active = true ORDER BY id'
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));