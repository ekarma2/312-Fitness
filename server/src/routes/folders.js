const express = require('express');
const pool = require('../db');

const router = express.Router();

// Helper: make sure the user has a Favorites folder
async function ensureFavorites(user_id) {
  await pool.query(
    `INSERT INTO video_folders (user_id, name, is_favorites)
     VALUES ($1, 'Favorites', TRUE)
     ON CONFLICT (user_id, name) DO NOTHING`,
    [user_id]
  );
}

// Helper: get a folder only if it belongs to this user
async function getFolder(id, user_id) {
  const { rows } = await pool.query(
    'SELECT * FROM video_folders WHERE id = $1 AND user_id = $2',
    [id, user_id]
  );
  return rows[0];
}

// GET /api/folders?user_id=1  -> folders with video counts (Favorites first)
router.get('/', async (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return res.status(400).json({ error: 'user_id is required' });

  try {
    await ensureFavorites(user_id);
    const { rows } = await pool.query(
      `SELECT f.*, COUNT(fv.video_id)::int AS video_count
         FROM video_folders f
         LEFT JOIN folder_videos fv ON fv.folder_id = f.id
        WHERE f.user_id = $1
        GROUP BY f.id
        ORDER BY f.is_favorites DESC, f.created_at, f.id`,
      [user_id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/folders/by-video/:videoId?user_id=1 -> ids of this user's folders holding the video
// (lets the player page show whether the heart is filled)
router.get('/by-video/:videoId', async (req, res) => {
  const videoId = Number(req.params.videoId);
  const { user_id } = req.query;
  if (!Number.isInteger(videoId) || !user_id) {
    return res.status(400).json({ error: 'videoId and user_id are required' });
  }

  try {
    const { rows } = await pool.query(
      `SELECT f.id, f.name, f.is_favorites
         FROM video_folders f
         JOIN folder_videos fv ON fv.folder_id = f.id
        WHERE f.user_id = $1 AND fv.video_id = $2`,
      [user_id, videoId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/folders  { user_id, name }
router.post('/', async (req, res) => {
  const { user_id, name } = req.body;
  if (!user_id || !name || !name.trim()) {
    return res.status(400).json({ error: 'user_id and name are required' });
  }

  try {
    await ensureFavorites(user_id);
    const { rows } = await pool.query(
      `INSERT INTO video_folders (user_id, name)
       VALUES ($1, $2)
       RETURNING *, 0 AS video_count`,
      [user_id, name.trim()]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'A folder with that name already exists' });
    }
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/folders/:id  { user_id, name }  (rename; Favorites is locked)
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id, name } = req.body;
  if (!Number.isInteger(id) || !user_id || !name || !name.trim()) {
    return res.status(400).json({ error: 'id, user_id and name are required' });
  }

  try {
    const folder = await getFolder(id, user_id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });
    if (folder.is_favorites) {
      return res.status(403).json({ error: 'The Favorites folder cannot be renamed' });
    }

    const { rows } = await pool.query(
      'UPDATE video_folders SET name = $1 WHERE id = $2 RETURNING *',
      [name.trim(), id]
    );
    res.json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'A folder with that name already exists' });
    }
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/folders/:id?user_id=1  (Favorites is locked; saved videos themselves are kept)
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id } = req.query;
  if (!Number.isInteger(id) || !user_id) {
    return res.status(400).json({ error: 'id and user_id are required' });
  }

  try {
    const folder = await getFolder(id, user_id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });
    if (folder.is_favorites) {
      return res.status(403).json({ error: 'The Favorites folder cannot be deleted' });
    }

    await pool.query('DELETE FROM video_folders WHERE id = $1', [id]);
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/folders/:id/videos?user_id=1  -> the videos saved in a folder
router.get('/:id/videos', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id } = req.query;
  if (!Number.isInteger(id) || !user_id) {
    return res.status(400).json({ error: 'id and user_id are required' });
  }

  try {
    const folder = await getFolder(id, user_id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });

    const { rows } = await pool.query(
      `SELECT v.*, fv.added_at
         FROM folder_videos fv
         JOIN videos v ON v.id = fv.video_id
        WHERE fv.folder_id = $1
        ORDER BY fv.added_at DESC`,
      [id]
    );
    res.json({ ...folder, videos: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/folders/:id/videos  { user_id, video_id }  -> save a video to a folder
router.post('/:id/videos', async (req, res) => {
  const id = Number(req.params.id);
  const { user_id, video_id } = req.body;
  if (!Number.isInteger(id) || !user_id || !Number.isInteger(Number(video_id))) {
    return res.status(400).json({ error: 'id, user_id and video_id are required' });
  }

  try {
    const folder = await getFolder(id, user_id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });

    const { rows } = await pool.query(
      `INSERT INTO folder_videos (folder_id, video_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING
       RETURNING *`,
      [id, Number(video_id)]
    );
    // no row back means it was already saved there
    if (rows.length === 0) return res.status(200).json({ message: 'Already saved' });
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23503') return res.status(404).json({ error: 'Video not found' });
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE remove  video from a folder
router.delete('/:id/videos/:videoId', async (req, res) => 
{
  const id = Number(req.params.id);
  const videoId = Number(req.params.videoId);
  const { user_id } = req.query;
  if (!Number.isInteger(id) || !Number.isInteger(videoId) || !user_id) 
{
    return res.status(400).json({ error: 'id, videoId and user_id are required' });
  }

  try 
  {
    const folder = await getFolder(id, user_id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });

    const { rowCount } = await pool.query(
      'DELETE FROM folder_videos WHERE folder_id = $1 AND video_id = $2',
      [id, videoId]
    );
    if (rowCount === 0) return res.status(404).json({ error: 'Video not in this folder' });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
