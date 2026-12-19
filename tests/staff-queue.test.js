const request = require('supertest');
const app = require('../app');
const pool = require('../config/db');
const { loginAs } = require('./helpers/login');

afterAll(async () => { await pool.end(); });

async function ticketById(id) {
  const [rows] = await pool.query('SELECT * FROM queue_tickets WHERE id = ?', [id]);
  return rows[0];
}

// A new waiting ticket for student 2 in the Cashier (office 2)
async function newCashierTicket() {
  const agent = await loginAs('s2@test.local');
  await agent.post('/student/queue/add').type('form')
    .send({ office_id: 2, purpose: 'test ticket' });
  const [rows] = await pool.query(
    'SELECT id FROM queue_tickets WHERE student_id = 2 ORDER BY id DESC LIMIT 1'
  );
  return rows[0].id;
}

describe('staff cannot touch another office', () => {
  // staff1 = Registrar (office 1). Ticket 12 belongs to the Cashier (office 2).
  it('edit is rejected with 403 and the message', async () => {
    const staff1 = await loginAs('staff1@test.local');
    const res = await staff1.post('/staff/queue/12/edit').type('form')
      .send({ student_id: 2, office_id: 2, purpose: 'hacked' });
    expect(res.status).toBe(403);
    expect(res.text).toContain('You cannot edit tickets belonging to another office.');
    expect((await ticketById(12)).purpose).toBe('payment of tuition balance');
  });

  it('opening the edit page is rejected with 403', async () => {
    const staff1 = await loginAs('staff1@test.local');
    const res = await staff1.get('/staff/queue/12/edit');
    expect(res.status).toBe(403);
  });

  it('complete and skip are rejected with 403, status unchanged', async () => {
    const staff1 = await loginAs('staff1@test.local');
    const a = await staff1.post('/staff/queue/12/served');
    const b = await staff1.post('/staff/queue/12/skip');
    expect(a.status).toBe(403);
    expect(b.status).toBe(403);
    expect((await ticketById(12)).status).toBe('waiting');
  });
});

describe('staff calls, completes and skips tickets (Cashier)', () => {
  let waitingId;

  it('call next moves the oldest waiting ticket to serving', async () => {
    const staff2 = await loginAs('staff2@test.local');
    const res = await staff2.post('/staff/queue/call-next').type('form').send({ office_id: 2 });
    expect(res.status).toBe(302);
    const row = await ticketById(12);
    expect(row.status).toBe('serving');
    expect(row.called_at).not.toBeNull();
  });

  it('call next is blocked while a ticket is still being served', async () => {
    waitingId = await newCashierTicket();
    const staff2 = await loginAs('staff2@test.local');
    const res = await staff2.post('/staff/queue/call-next').type('form').send({ office_id: 2 });
    expect(res.status).toBe(302);
    expect(res.headers.location).toContain('error=');
    expect((await ticketById(waitingId)).status).toBe('waiting');
  });

  it('serving ticket can be completed', async () => {
    const staff2 = await loginAs('staff2@test.local');
    await staff2.post('/staff/queue/12/served');
    expect((await ticketById(12)).status).toBe('completed');
  });

  it('a waiting ticket cannot be completed or skipped', async () => {
    const staff2 = await loginAs('staff2@test.local');
    const a = await staff2.post('/staff/queue/' + waitingId + '/served');
    const b = await staff2.post('/staff/queue/' + waitingId + '/skip');
    expect(a.headers.location).toContain('error=');
    expect(b.headers.location).toContain('error=');
    expect((await ticketById(waitingId)).status).toBe('waiting');
  });

    it('staff cannot call next for another office by changing the form', async () => {
    const staff1 = await loginAs('staff1@test.local');
    await staff1.post('/staff/queue/call-next').type('form').send({ office_id: 2 });
    // The Cashier ticket must be untouched
    expect((await ticketById(waitingId)).status).toBe('waiting');
    // staff1 can only act on the Registrar, so put ticket 7 back for other tests
    await pool.query("UPDATE queue_tickets SET status = 'waiting', called_at = NULL WHERE id = 7");
  });

  it('serving ticket can be skipped', async () => {
    const staff2 = await loginAs('staff2@test.local');
    await staff2.post('/staff/queue/call-next').type('form').send({ office_id: 2 });
    expect((await ticketById(waitingId)).status).toBe('serving');
    await staff2.post('/staff/queue/' + waitingId + '/skip');
    expect((await ticketById(waitingId)).status).toBe('skipped');
  });
});

describe('staff route protection', () => {
  it('staff cannot open the admin page', async () => {
    const staff1 = await loginAs('staff1@test.local');
    const res = await staff1.get('/admin/users');
    expect(res.status).toBe(403);
  });

  it('logged-out POST to call-next goes to /login', async () => {
    const res = await request(app).post('/staff/queue/call-next').type('form').send({ office_id: 1 });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/login');
  });
});