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
  CREATE TABLE IF NOT EXISTS blacklist (
    phone TEXT PRIMARY KEY,
    report_count INTEGER NOT NULL,
    status TEXT NOT NULL,
    reason TEXT,
    last_reported_at TEXT,
    sources TEXT
  )
`).run();

// Tabla de logs de llamadas para frecuencia
db.prepare(`
  CREATE TABLE IF NOT EXISTS call_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    phone TEXT NOT NULL,
    timestamp TEXT NOT NULL,
    country TEXT,
    risk_score INTEGER
  )
`).run();

// Índice para consultas rápidas
db.prepare('CREATE INDEX IF NOT EXISTS idx_call_logs_phone_timestamp ON call_logs (phone, timestamp)').run();

function addNumber(phone, reason = 'reported', source = 'user') {
  const normalized = phone.trim();
  const now = new Date().toISOString();

  const existing = db.prepare('SELECT * FROM blacklist WHERE phone = ?').get(normalized);
  if (existing) {
    const newCount = existing.report_count + 1;
    const sources = JSON.parse(existing.sources || '[]');
    sources.push({ source, at: now });

    db.prepare(
      'UPDATE blacklist SET report_count = ?, status = ?, reason = ?, last_reported_at = ?, sources = ? WHERE phone = ?'
    ).run(newCount, 'active', reason, now, JSON.stringify(sources), normalized);

    return db.prepare('SELECT * FROM blacklist WHERE phone = ?').get(normalized);
  }

  db.prepare(
    'INSERT INTO blacklist (phone, report_count, status, reason, last_reported_at, sources) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(normalized, 1, 'active', reason, now, JSON.stringify([{ source, at: now }]));

  return db.prepare('SELECT * FROM blacklist WHERE phone = ?').get(normalized);
}

function getNumber(phone) {
  if (!phone) return null;
  return db.prepare('SELECT * FROM blacklist WHERE phone = ?').get(phone.trim());
}

function listAll() {
  return db.prepare('SELECT * FROM blacklist').all();
}

// Funciones para call_logs
function logCall(phone, country = 'AR', riskScore = 0) {
  const now = new Date().toISOString();
  db.prepare('INSERT INTO call_logs (phone, timestamp, country, risk_score) VALUES (?, ?, ?, ?)').run(phone.trim(), now, country, riskScore);
}

function getCallFrequency(phone, hours = 1) {
  const now = new Date();
  const past = new Date(now.getTime() - hours * 60 * 60 * 1000).toISOString();
  return db.prepare('SELECT COUNT(*) as count FROM call_logs WHERE phone = ? AND timestamp > ?').get(phone.trim(), past).count;
}

function getRecentCalls(phone, limit = 10) {
  return db.prepare('SELECT * FROM call_logs WHERE phone = ? ORDER BY timestamp DESC LIMIT ?').all(phone.trim(), limit);
}

module.exports = { addNumber, getNumber, listAll, logCall, getCallFrequency, getRecentCalls };
