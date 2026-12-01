const express = require('express');
const pool = require('../db');

const router = express.Router();

// GET /api/videos?q=yoga&topic=strength
// q matches title, description or any tag (case-insensitive); topic filters by category
router.get('/', async (req, res) => 
    {
  const { q, topic } = req.query;

  const conditions = [];
  const params = [];

  if (q && q.trim()) {
    params.push(`%${q.trim()}%`);
    conditions.push(
      `(title ILIKE $${params.length}
        OR description ILIKE $${params.length}
        OR array_to_string(tags, ' ') ILIKE $${params.length})`
    );
  }

  if (topic) {
    params.push(topic.toLowerCase());
    conditions.push(`topic = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  try {
    const { rows } = await pool.query(
      `SELECT * FROM videos ${where} ORDER BY id`,
      params
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/videos/:id
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'id must be a number' });
  }

  try {
    const { rows } = await pool.query('SELECT * FROM videos WHERE id = $1', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Video not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
