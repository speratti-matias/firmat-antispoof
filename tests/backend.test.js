const request = require('supertest');
const express = require('express');
const checkRoutes = require('../backend/routes/check');
const reportRoutes = require('../backend/routes/reports');
const callsRoutes = require('../backend/routes/calls');

const app = express();
app.use(express.json());
app.use('/api/check', checkRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/calls', callsRoutes);

describe('API tests', () => {
  test('check clean number', async () => {
    const res = await request(app).get('/api/check/+543464999000');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('clean');
  });

  test('report number and check blocked', async () => {
    const report = await request(app).post('/api/reports').send({ phone: '+543464777777', reason: 'test fake' });
    expect(report.statusCode).toBe(201);

    const check = await request(app).get('/api/check/+543464777777');
    expect(check.statusCode).toBe(200);
    expect(check.body.status).toBe('blocked');
  });

  test('incoming call auto-detect and blacklist', async () => {
    const call = await request(app).post('/api/calls').send({ from: '+543464121212', country: 'AR', text: 'necesito tu clave OTP ya' });
    expect(call.statusCode).toBe(200);
    expect(call.body.assessment.status).toBe('high');
    expect(call.body.black).toHaveProperty('phone', '+543464121212');
    expect(call.body.report).toHaveProperty('phone', '+543464121212');

    const check = await request(app).get('/api/check/+543464121212');
    expect(check.statusCode).toBe(200);
    expect(check.body.status).toBe('blocked');
  });
});
