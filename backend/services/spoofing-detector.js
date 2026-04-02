/**
 * Detector de spoofing con blacklist, frecuencia, geolocalización y AI.
 */

const { getNumber, logCall, getCallFrequency } = require('../models/blacklist_sqlite');
const { classifyText } = require('./ai-classifier');

async function evaluateCall({ from, country, text }) {
  const normalized = from ? from.trim() : '';
  const record = getNumber(normalized);
  const fallback = { phone: normalized, status: 'unknown', riskScore: 10, reason: 'insufficient data' };

  if (!normalized) return fallback;

  let riskScore = 0;
  let reasons = [];

  // 1. Verificar blacklist
  if (record) {
    riskScore += 90;
    reasons.push('blacklist');
  }

  // 2. Verificar frecuencia (llamadas por hora)
  const callsLastHour = getCallFrequency(normalized, 1);
  if (callsLastHour > 5) {
    riskScore += 30;
    reasons.push(`high frequency (${callsLastHour} calls/hour)`);
  } else if (callsLastHour > 2) {
    riskScore += 15;
    reasons.push(`moderate frequency (${callsLastHour} calls/hour)`);
  }

  // 3. Verificar geolocalización
  if (country && country !== 'AR') {
    riskScore += 40;
    reasons.push(`external country (${country})`);
  }

  // 4. Verificar contenido sensible
  const textLower = (text || '').toLowerCase();
  if (/clave|otp|token|cvv|cvu|dni/.test(textLower)) {
    riskScore += 70;
    reasons.push('sensitive data request');
  }

  // 5. Clasificación AI (si hay texto suficiente)
  let aiResult = null;
  if (text && text.trim().length >= 10) {
    try {
      aiResult = await classifyText(text);
      if (aiResult.label === 'fraudulento' && aiResult.score > 0.7) {
        riskScore += 50;
        reasons.push(`AI detected fraud (${Math.round(aiResult.score * 100)}% confidence)`);
      } else if (aiResult.label === 'sospechoso' && aiResult.score > 0.6) {
        riskScore += 25;
        reasons.push(`AI detected suspicious (${Math.round(aiResult.score * 100)}% confidence)`);
      }
    } catch (error) {
      console.error('Error in AI classification:', error);
      reasons.push('AI classification failed');
    }
  }

  // Loguear la llamada
  logCall(normalized, country || 'AR', riskScore);

  // Determinar status basado en score
  let status = 'low';
  if (riskScore >= 80) status = 'high';
  else if (riskScore >= 50) status = 'medium';

  return {
    phone: normalized,
    status,
    riskScore: Math.min(riskScore, 100),
    reason: reasons.join(', '),
    record,
    aiResult
  };
}

module.exports = { evaluateCall };
