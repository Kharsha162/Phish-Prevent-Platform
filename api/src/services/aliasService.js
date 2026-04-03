const Database = require('better-sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, '../../data/phish.db');
const db = new Database(DB_PATH);

function createAlias(realEmail, ttlDays = 7) {
  const id = uuidv4();
  const alias = `${realEmail.split('@')[0]}.alias.${id.slice(0,8)}@alias.local`;
  const created_at = Date.now();
  const stmt = db.prepare('INSERT INTO aliases (id, alias_email, real_email, created_at, ttl_days, destroyed) VALUES (?,?,?,?,?,0)');
  stmt.run(id, alias, realEmail, created_at, ttlDays);
  return { id, alias, realEmail, created_at, ttlDays };
}

function destroyAliasById(id) {
  const ts = Date.now();
  const stmt = db.prepare('UPDATE aliases SET destroyed=1 WHERE id = ?');
  stmt.run(id);
  return { id, destroyed: true, ts };
}

function getAliasByEmail(aliasEmail) {
  const stmt = db.prepare('SELECT * FROM aliases WHERE alias_email = ? LIMIT 1');
  return stmt.get(aliasEmail);
}

module.exports = { createAlias, destroyAliasById, getAliasByEmail };
