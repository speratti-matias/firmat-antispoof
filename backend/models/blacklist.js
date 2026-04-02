const bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rEOsoco soconst bl rt > backend/services/spoofing-detector.js <<'EOF'
/**
 * Detector simple de spoofing basado en blacklist + reglas básicas.
 * En esta versión de MVP, usamos solo la lista negra comunitaria.
 */

const { getNumber } = require('../models/blacklist');

function evaluateCall({ from, country, text }) {
  const normalized = from ? from.trim() : '';
  const record = getNumber(normalized);
  const fallback = { phone: normalized, status: 'unknown', riskScore: 10, reason: 'insufficient data' };

  if (!normalized) return fallback;

  if (record) {
    return { phone: normalized, status: 'high', riskScore: 95, reason: 'blacklist', record };
  }

  const textLower = (text || '').toLowerCase();
  if (/clave|otp|token|cvv|cvu|dni/.test(textLower)) {
    return { phone: normalized, status: 'high', riskScore: 80, reason: 'sensitive data request' };
  }

  if (country && country !== 'AR') {
    return { phone: normalized, status: 'medium', riskScore: 50, reason: 'external country' };
  }

  return { phone: normalized, status: 'low', riskScore: 10, reason: 'no sign yet' };
}

module.exports = { evaluateCall };
