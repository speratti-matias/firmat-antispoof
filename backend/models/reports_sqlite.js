const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'blacklist.db');
const db = new Database(dbPath);

db.prepare(`
  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    phone TEXT NOT NULL,
    reason TEXT,
    source TEXT,
    note TEXT,
    created_at TEXT NOT NULL
  )
`).run();

function addReport({ phone, reason = 'unspecified', source = 'user', note = '' }) {
  const now = new Date().toISOString();
  const normalized = (phone || '').trim();

  if (!normalized) {
    throw new Error('phone is required');
  }

  const result = db
    .prepare('INSERT INTO reports (phone, reason, source, note, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(normalized, reason, source, note, now);

  return { id: result.lastInsertRowid, phone: normalized, reason, source, note, created_at: now };
}

function getReports({ phone } = {}) {
  if (phone) {
    return db.prepare('SELECT * FROM reports WHERE phone = ? ORDER BY created_at DESC').all(phone.trim());
  }
  return db.prepare('SELECT * FROM reports ORDER BY created_at DESC').all();
}

module.exports = { addReport, getReports };
