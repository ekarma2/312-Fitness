const express = require('express');
const pool = require('../db');

const router = express.Router();

// GET /api/goals?user_id=1
router.get('/', async (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return res.status(400).json({ error: 'user_id is required' });

  try {
    const { rows } = await pool.query(
      'SELECT * FROM goals WHERE user_id = $1 ORDER BY status, deadline NULLS LAST, id DESC',
      [user_id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/goals
router.post('/', async (req, res) => {
  const { user_id, goal_type, title, target_value, current_value, unit, deadline } = req.body;
  if (!user_id || !goal_type || !title) {
    return res.status(400).json({ error: 'user_id, goal_type and title are required' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO goals (user_id, goal_type, title, target_value, current_value, unit, deadline)
       VALUES ($1, $2, $3, $4, COALESCE($5, 0), $6, $7)
       RETURNING *`,
      [user_id, goal_type, title, target_value, current_value, unit, deadline]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    // 23514 = check constraint violation (bad goal_type, negative number)
    if (err.code === '23514') return res.status(400).json({ error: 'Invalid goal value' });
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/goals/:id  (edit any field; omitted fields stay unchanged)
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id, goal_type, title, target_value, current_value, unit, deadline, status } = req.body;

  if (!Number.isInteger(id) || !user_id) {
    return res.status(400).json({ error: 'id and user_id are required' });
  }

  try {
    const { rows } = await pool.query(
      `UPDATE goals
          SET goal_type     = COALESCE($1, goal_type),
              title         = COALESCE($2, title),
              target_value  = COALESCE($3, target_value),
              current_value = COALESCE($4, current_value),
              unit          = COALESCE($5, unit),
              deadline      = COALESCE($6, deadline),
              status        = COALESCE($7, status)
        WHERE id = $8 AND user_id = $9
        RETURNING *`,
      [goal_type, title, target_value, current_value, unit, deadline, status, id, user_id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Goal not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    if (err.code === '23514') return res.status(400).json({ error: 'Invalid goal value' });
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/goals/:id?user_id=1
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id } = req.query;

  if (!Number.isInteger(id) || !user_id) {
    return res.status(400).json({ error: 'id and user_id are required' });
  }

  try {
    const { rowCount } = await pool.query(
      'DELETE FROM goals WHERE id = $1 AND user_id = $2',
      [id, user_id]
    );
    if (rowCount === 0) return res.status(404).json({ error: 'Goal not found' });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
