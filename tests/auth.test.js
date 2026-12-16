const request = require('supertest');
const app = require('../app');
const pool = require('../config/db');
const { loginAs } = require('./helpers/login');

afterAll(async () => { await pool.end(); });

describe('login', () => {
  it('student logs in and goes to the dashboard', async () => {
    const res = await request(app).post('/login').type('form')
      .send({ email: 's1@test.local', password: 'test-password' });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/student/dashboard');
  });

  it('wrong password is rejected with 401', async () => {
    const res = await request(app).post('/login').type('form')
      .send({ email: 's1@test.local', password: 'wrong-password' });
    expect(res.status).toBe(401);
  });

  it('empty credentials are rejected with 400', async () => {
    const res = await request(app).post('/login').type('form').send({});
    expect(res.status).toBe(400);
  });
});

describe('access control', () => {
  it('logged-out visitor is redirected to /login', async () => {
    const res = await request(app).get('/student/dashboard');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/login');
  });

  it('student gets 403 on the admin page', async () => {
    const agent = await loginAs('s1@test.local');
    const res = await agent.get('/admin/users');
    expect(res.status).toBe(403);
  });

  it('admin can open the admin page', async () => {
    const agent = await loginAs('admin@test.local');
    const res = await agent.get('/admin/users');
    expect(res.status).toBe(200);
  });
});