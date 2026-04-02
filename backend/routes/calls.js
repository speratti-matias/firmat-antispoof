const express = require('express');
const router = express.Router();
const { evaluateCall } = require('../services/spoofing-detector');
const { addNumber } = require('../models/blacklist_sqlite');
const { addReport } = require('../models/reports_sqlite');
const { notifyNewBlacklist } = require('../services/whatsapp-notification');

// Simular recepción de llamada entrante y detección de spoofing
router.post('/', async (req, res) => {
  const { from, country, text } = req.body;
  if (!from) {
    return res.status(400).json({ error: 'from is required' });
  }

  const assessment = await evaluateCall({ from, country, text });

  // Si detectamos alto riesgo, meterlo en blacklist/report y notificar
  if (assessment.riskScore >= 80) {
    const black = addNumber(from, 'auto-detected spoofing', 'system');
    const report = addReport({ phone: from, reason: 'auto-detected', source: 'system', note: text || '' });

    // Notificar via WhatsApp
    try {
      await notifyNewBlacklist(from, 'auto-detected spoofing');
    } catch (e) {
      console.error('Error en notificación WhatsApp:', e);
    }

    return res.status(200).json({ assessment, black, report });
  }

  return res.status(200).json({ assessment });
});

module.exports = router;