/**
 * Servicio de notificaciones simple (simulado) para enviar alertas.
 * En producción se conecta a WhatsApp, SMS o Push.
 */

function notifyCommunity(message) {
  console.log('[notify] ', message);
  return true;
}

module.exports = { notifyCommunity };
