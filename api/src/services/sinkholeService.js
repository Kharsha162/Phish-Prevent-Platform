const Database = require('better-sqlite3');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, '../../data/phish.db');
const db = new Database(DB_PATH);

function logRequest({ path: reqPath, ip, headers = {}, body = '' }) {
  const id = uuidv4();
  const ts = Date.now();
  const stmt = db.prepare('INSERT INTO sink_requests (id,path,ip,headers,body,ts) VALUES (?,?,?,?,?,?)');
  stmt.run(id, reqPath, ip, JSON.stringify(headers || {}), typeof body === 'string' ? body : JSON.stringify(body), ts);
  return { id, ts };
}

function listRequests(limit = 100) {
  const stmt = db.prepare('SELECT * FROM sink_requests ORDER BY ts DESC LIMIT ?');
  return stmt.all(limit);
}

module.exports = { logRequest, listRequests };
