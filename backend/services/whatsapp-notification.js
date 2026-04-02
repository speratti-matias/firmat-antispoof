const twilio = require('twilio');

// Twilio credentials
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Número de WhatsApp de Twilio (debe estar habilitado)
const fromWhatsApp = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886'; // Ejemplo

async function sendWhatsAppMessage(to, message) {
  try {
    const response = await client.messages.create({
      from: fromWhatsApp,
      to: `whatsapp:${to}`,
      body: message,
    });
    console.log(`WhatsApp enviado a ${to}: ${response.sid}`);
    return response;
  } catch (error) {
    console.error('Error enviando WhatsApp:', error);
    throw error;
  }
}

async function notifyNewBlacklist(phone, reason) {
  // Lista de números a notificar (puedes hardcodear o usar DB)
  const subscribers = ['+5493464123456']; // Ejemplo, cambiar por números reales

  const message = `🚨 Alerta FIrmat: Nuevo número sospechoso reportado: ${phone}. Razón: ${reason}. Verifica en la app.`;

  for (const sub of subscribers) {
    try {
      await sendWhatsAppMessage(sub, message);
    } catch (e) {
      console.error(`Error notificando a ${sub}:`, e);
    }
  }
}

module.exports = { sendWhatsAppMessage, notifyNewBlacklist };