const request = require('supertest');
const app = require('../app');
const pool = require('../config/db');

afterAll(async () => { await pool.end(); });

describe('public routes', () => {
  it('GET /health reports ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});