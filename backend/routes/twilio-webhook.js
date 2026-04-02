const express = require('express');
const router = express.Router();
const { evaluateCall } = require('../services/spoofing-detector');
const twilio = require('twilio');

// Twilio credentials (set in .env or environment variables)
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Webhook para llamadas entrantes de Twilio
router.post('/incoming-call', (req, res) => {
  const { From, To, CallSid } = req.body; // Twilio parameters

  console.log(`Incoming call from ${From} to ${To}, CallSid: ${CallSid}`);

  // Evaluar riesgo de spoofing
  const assessment = evaluateCall({ from: From, country: 'AR' }); // Asumir AR por defecto, o detectar

  let twimlResponse;

  if (assessment.riskScore >= 80) {
    // Alto riesgo: rechazar llamada
    twimlResponse = `<?xml version="1.0" encoding="UTF-8"?>
    <Response>
      <Say voice="alice" language="es-ES">Esta llamada ha sido bloqueada por sospecha de fraude. Por favor, contacte al número oficial de FIrmat.</Say>
      <Hangup/>
    </Response>`;
    console.log(`Call ${CallSid} blocked: ${assessment.reason}`);
  } else {
    // Bajo riesgo: aceptar y conectar
    twimlResponse = `<?xml version="1.0" encoding="UTF-8"?>
    <Response>
      <Say voice="alice" language="es-ES">Bienvenido a FIrmat Santa Fe. Su llamada está siendo procesada.</Say>
      <Dial>+543464123456</Dial> <!-- Número oficial o agente -->
    </Response>`;
    console.log(`Call ${CallSid} accepted: ${assessment.reason}`);
  }

  res.type('text/xml');
  res.send(twimlResponse);
});

module.exports = router;