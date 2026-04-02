const express = require('express');
const router = express.Router();
const { getNumber } = require('../models/blacklist_sqlite');

// Chequear un número en blacklist
router.get('/:phone', (req, res) => {
  const { phone } = req.params;
  if (!phone) {
    return res.status(400).json({ error: 'phone is required' });
  }

  const record = getNumber(phone);
  if (!record) {
    return res.json({ phone, status: 'clean', score: 0 });
  }

  return res.json({ phone, status: 'blocked', score: 100, record });
});

module.exports = router;
