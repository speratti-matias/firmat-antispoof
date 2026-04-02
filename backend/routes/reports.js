const express = require('express');
const router = express.Router();
const { addNumber, listAll } = require('../models/blacklist_sqlite');
const { addReport, getReports } = require('../models/reports_sqlite');
const { notifyNewBlacklist } = require('../services/whatsapp-notification');

// Registrar reporte de número sospechoso
router.post('/', async (req, res) => {
  const { phone, reason, source, note } = req.body;
  if (!phone) {
    return res.status(400).json({ error: 'phone is required' });
  }

  const blacklistEntry = addNumber(phone, reason || 'fraude', source || 'user');
  const reportEntry = addReport({ phone, reason: reason || 'fraude', source: source || 'user', note: note || '' });

  // Notificar via WhatsApp
  try {
    await notifyNewBlacklist(phone, reason || 'fraude');
  } catch (e) {
    console.error('Error en notificación WhatsApp:', e);
  }

  return res.status(201).json({ phone: phone.trim(), blacklistEntry, reportEntry });
});

// Listar todos los reportes históricos
router.get('/', (req, res) => {
  const { phone } = req.query;
  const all = getReports({ phone });
  res.json(all);
});

module.exports = router;
