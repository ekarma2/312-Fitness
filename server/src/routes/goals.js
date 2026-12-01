const express = require('express');
const pool = require('../db');

const router = express.Router();

function findProblem({ title, target_value, unit, current_value }) {
  if (!title || !unit) return 'title and unit are required';
  if (title.length > 100 || unit.length > 30) {
    return 'title must be 100 characters or fewer and unit 30 or fewer';
  }
  if (!Number.isInteger(target_value) || target_value <= 0) {
    return 'target_value must be a whole number above 0';
  }
  if (!Number.isInteger(current_value) || current_value < 0) {
    return 'current_value must be a whole number, 0 or more';
  }
  return null;
}

// GET /api/goals?user_id=1
router.get('/', async (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return res.status(400).json({ error: 'user_id is required' });

  try {
    const { rows } = await pool.query(
      'SELECT * FROM goals WHERE user_id = $1 ORDER BY id',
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
  const { user_id, title, target_value, unit, current_value = 0 } = req.body;
  if (!user_id) return res.status(400).json({ error: 'user_id is required' });

  const problem = findProblem({ title, target_value, unit, current_value });
  if (problem) return res.status(400).json({ error: problem });

  try {
    const { rows } = await pool.query(
      `INSERT INTO goals (user_id, title, target_value, unit, current_value)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [user_id, title, target_value, unit, current_value]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/goals/1  (edit a goal)
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id, title, target_value, unit, current_value } = req.body;

  if (!Number.isInteger(id) || !user_id) {
    return res.status(400).json({ error: 'id and user_id are required' });
  }

  const problem = findProblem({ title, target_value, unit, current_value });
  if (problem) return res.status(400).json({ error: problem });

  try {
    const { rows } = await pool.query(
      `UPDATE goals
          SET title = $1,
              target_value = $2,
              unit = $3,
              current_value = $4
        WHERE id = $5 AND user_id = $6
        RETURNING *`,
      [title, target_value, unit, current_value, id, user_id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Goal not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/goals/1/progress  (add to a goal's progress)
router.post('/:id/progress', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id, amount } = req.body;

  if (!Number.isInteger(id) || !user_id) {
    return res.status(400).json({ error: 'id and user_id are required' });
  }
  if (!Number.isInteger(amount) || amount <= 0) {
    return res.status(400).json({ error: 'amount must be a whole number above 0' });
  }

  try {
    const { rows } = await pool.query(
      `UPDATE goals
          SET current_value = current_value + $1
        WHERE id = $2 AND user_id = $3
        RETURNING *`,
      [amount, id, user_id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Goal not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/goals/1?user_id=1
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
