const express = require('express');
const router = express.Router();
const scoring = require('../services/scoringService');
const Database = require('better-sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, '../../data/phish.db');
const db = new Database(DB_PATH);

// POST /api/ttsl/score { payload }
router.post('/score', (req, res) => {
  const payload = req.body || {};
  const score = scoring.scoreTransaction(payload);
  const action = score > 60 ? 'block' : 'allow';
  const id = uuidv4();
  const ts = Date.now();
  db.prepare('INSERT INTO transactions (id,payload,score,action,ts) VALUES (?,?,?,?,?)').run(id, JSON.stringify(payload), score, action, ts);
  res.json({ id, score, action });
});

// GET /api/ttsl/list
router.get('/list', (req, res) => {
  const rows = db.prepare('SELECT * FROM transactions ORDER BY ts DESC LIMIT 200').all();
  res.json({ transactions: rows });
});

module.exports = router;
