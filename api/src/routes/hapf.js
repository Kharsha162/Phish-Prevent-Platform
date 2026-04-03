const express = require('express');
const router = express.Router();
const Database = require('better-sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, '../../data/phish.db');
const db = new Database(DB_PATH);

// POST /api/hapf/submit -> push edge-case for human review (type, payload)
router.post('/submit', (req, res) => {
  const { type, payload } = req.body;
  const id = uuidv4();
  const stmt = db.prepare('INSERT INTO human_tasks (id,type,payload,status,created_at) VALUES (?,?,?,?,?)');
  stmt.run(id, type || 'unknown', JSON.stringify(payload || {}), 'pending', Date.now());
  res.json({ ok: true, id });
});

// GET /api/hapf/pending
router.get('/pending', (req, res) => {
  const rows = db.prepare('SELECT * FROM human_tasks WHERE status = ? ORDER BY created_at DESC LIMIT 200').all('pending');
  res.json({ tasks: rows });
});

// POST /api/hapf/resolve  { id, decision }
router.post('/resolve', (req, res) => {
  const { id, decision } = req.body;
  const now = Date.now();
  db.prepare('UPDATE human_tasks SET status = ?, resolved_at = ? WHERE id = ?').run(decision, now, id);
  res.json({ ok: true, id, decision });
});

module.exports = router;
