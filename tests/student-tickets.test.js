const request = require('supertest');
const app = require('../app');
const pool = require('../config/db');
const { loginAs } = require('./helpers/login');

afterAll(async () => { await pool.end(); });

async function ticketById(id) {
  const [rows] = await pool.query('SELECT * FROM queue_tickets WHERE id = ?', [id]);
  return rows[0];
}

// Student requests a ticket, then we read its id straight from the database.
async function createTicketFor(agent, studentId, officeId, purpose) {
  await agent.post('/student/queue/add').type('form').send({ office_id: officeId, purpose });
  const [rows] = await pool.query(
    'SELECT id FROM queue_tickets WHERE student_id = ? ORDER BY id DESC LIMIT 1',
    [studentId]
  );
  return rows[0].id;
}

describe('student requests a ticket', () => {
  it('valid request creates a waiting ticket', async () => {
    const agent = await loginAs('s1@test.local');
    const res = await agent.post('/student/queue/add').type('form')
      .send({ office_id: 1, purpose: 'request for TOR' });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/student/dashboard?created=1');

    const [rows] = await pool.query(
      "SELECT * FROM queue_tickets WHERE student_id = 1 AND purpose = 'request for TOR'"
    );
    expect(rows.length).toBe(1);
    expect(rows[0].status).toBe('waiting');
    expect(rows[0].office_id).toBe(1);
  });

  it('non-existent office is rejected with 400 and nothing is saved', async () => {
    const [before] = await pool.query('SELECT COUNT(*) AS n FROM queue_tickets');
    const agent = await loginAs('s1@test.local');
    const res = await agent.post('/student/queue/add').type('form')
      .send({ office_id: 9999, purpose: 'x' });
    expect(res.status).toBe(400);
    const [after] = await pool.query('SELECT COUNT(*) AS n FROM queue_tickets');
    expect(after[0].n).toBe(before[0].n);
  });

  it('purpose longer than 255 characters is rejected with 400', async () => {
    const agent = await loginAs('s1@test.local');
    const res = await agent.post('/student/queue/add').type('form')
      .send({ office_id: 1, purpose: 'a'.repeat(256) });
    expect(res.status).toBe(400);
  });
});

describe('student edits own ticket purpose', () => {
  it('can edit a waiting ticket', async () => {
    const agent = await loginAs('s1@test.local');
    const id = await createTicketFor(agent, 1, 1, 'old purpose');
    await agent.post('/student/tickets/' + id + '/edit-purpose').type('form')
      .send({ purpose: 'new purpose' });
    expect((await ticketById(id)).purpose).toBe('new purpose');
  });

  it('cannot edit another student\'s ticket', async () => {
    const other = await loginAs('s2@test.local');
    await other.post('/student/tickets/7/edit-purpose').type('form')
      .send({ purpose: 'hacked' });
    expect((await ticketById(7)).purpose).toBe('scholarship application');
  });

  it('cannot edit a ticket that is no longer waiting', async () => {
    const agent = await loginAs('s1@test.local');
    const id = await createTicketFor(agent, 1, 1, 'will be serving');
    await pool.query("UPDATE queue_tickets SET status = 'serving' WHERE id = ?", [id]);
    await agent.post('/student/tickets/' + id + '/edit-purpose').type('form')
      .send({ purpose: 'changed' });
    expect((await ticketById(id)).purpose).toBe('will be serving');
  });
});

describe('student cancels a ticket', () => {
  it('can cancel own waiting ticket, and the row is kept', async () => {
    const agent = await loginAs('s1@test.local');
    const id = await createTicketFor(agent, 1, 1, 'to cancel');
    await agent.post('/student/tickets/' + id + '/cancel');
    const row = await ticketById(id);
    expect(row).toBeDefined();
    expect(row.status).toBe('cancelled');
  });

  it('cannot cancel a serving ticket (direct request)', async () => {
    const agent = await loginAs('s1@test.local');
    const id = await createTicketFor(agent, 1, 1, 'serving one');
    await pool.query("UPDATE queue_tickets SET status = 'serving' WHERE id = ?", [id]);
    await agent.post('/student/tickets/' + id + '/cancel');
    expect((await ticketById(id)).status).toBe('serving');
  });

    it('cannot cancel another student\'s ticket', async () => {
    const before = (await ticketById(7)).status;
    const other = await loginAs('s2@test.local');
    await other.post('/student/tickets/7/cancel');
    expect((await ticketById(7)).status).toBe(before);
  });
});