const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const checkRoutes = require('./routes/check');
const reportRoutes = require('./routes/reports');
const callsRoutes = require('./routes/calls');
const twilioWebhookRoutes = require('./routes/twilio-webhook');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false })); // Para Twilio webhooks

app.use('/api/check', checkRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/calls', callsRoutes);
app.use('/twilio', twilioWebhookRoutes);

app.get('/', (req, res) => {
  res.send('FIrmat Santa Fe Anti-Spoofing API');
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
