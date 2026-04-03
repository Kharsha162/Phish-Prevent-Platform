const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, '../../data/phish.db');
const db = new Database(DB_PATH);
const SAMPLE_PATH = path.join(__dirname, '../../decoy-generator/sample_personas.json');

function loadSampleDecoys() {
  if (!fs.existsSync(SAMPLE_PATH)) return [];
  const arr = JSON.parse(fs.readFileSync(SAMPLE_PATH, 'utf8'));
  const insert = db.prepare('INSERT OR IGNORE INTO decoys (id, persona, email, created_at, interactions) VALUES (?,?,?,?,0)');
  const now = Date.now();
  arr.forEach(p => {
    const id = p.id || uuidv4();
    insert.run(id, JSON.stringify(p), p.email, now);
  });
  return listDecoys();
}

function listDecoys(limit = 100) {
  const stmt = db.prepare('SELECT * FROM decoys ORDER BY created_at DESC LIMIT ?');
  return stmt.all(limit);
}

function recordInteraction(decoyId) {
  const stmt = db.prepare('UPDATE decoys SET interactions = interactions + 1 WHERE id = ?');
  stmt.run(decoyId);
}

module.exports = { loadSampleDecoys, listDecoys, recordInteraction };
