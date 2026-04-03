const Database = require('better-sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { makeFingerprint } = require('../utils/fingerprint');

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, '../../data/phish.db');
const db = new Database(DB_PATH);

function saveAttack({ hid, ip, user_agent, keystrokes = '', submitted_creds = '' }) {
  const id = uuidv4();
  const ts = Date.now();
  const fingerprint = makeFingerprint({ ip, ua: user_agent, extra: hid });
  const stmt = db.prepare(`INSERT INTO attacks (id,hid,ip,user_agent,keystrokes,submitted_creds,fingerprint,ts) VALUES (?,?,?,?,?,?,?,?)`);
  stmt.run(id, hid || null, ip || null, user_agent || null, keystrokes || null, submitted_creds || null, fingerprint, ts);
  return { id, fingerprint, ts };
}

function listAttacks(limit = 50) {
  const stmt = db.prepare('SELECT * FROM attacks ORDER BY ts DESC LIMIT ?');
  return stmt.all(limit);
}

module.exports = { saveAttack, listAttacks };
