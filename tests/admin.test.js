const pool = require('../config/db');
const { loginAs } = require('./helpers/login');

afterAll(async () => { await pool.end(); });

async function one(sql, params = []) {
  const [rows] = await pool.query(sql, params);
  return rows[0];
}
async function count(sql, params = []) {
  const [rows] = await pool.query(sql, params);
  return rows[0].n;
}

describe('admin manages offices', () => {
  it('adds a new office', async () => {
    const admin = await loginAs('admin@test.local');
    const res = await admin.post('/admin/offices').type('form').send({ name: 'Clinic' });
    expect(res.status).toBe(302);
    expect(res.headers.location).toContain('message=');
    expect(await count("SELECT COUNT(*) AS n FROM offices WHERE name = 'Clinic'")).toBe(1);
  });

  it('rejects a duplicate office name', async () => {
    const admin = await loginAs('admin@test.local');
    const res = await admin.post('/admin/offices').type('form').send({ name: 'Registrar' });
    expect(res.headers.location).toContain('error=');
    expect(await count("SELECT COUNT(*) AS n FROM offices WHERE name = 'Registrar'")).toBe(1);
  });

  it('rejects an empty office name', async () => {
    const before = await count('SELECT COUNT(*) AS n FROM offices');
    const admin = await loginAs('admin@test.local');
    const res = await admin.post('/admin/offices').type('form').send({ name: '   ' });
    expect(res.headers.location).toContain('error=');
    expect(await count('SELECT COUNT(*) AS n FROM offices')).toBe(before);
  });

  it('renames an office, but not to an existing name', async () => {
    const admin = await loginAs('admin@test.local');
    const clinic = await one("SELECT id FROM offices WHERE name = 'Clinic'");

    await admin.post('/admin/offices/' + clinic.id + '/edit').type('form').send({ name: 'Health Clinic' });
    expect((await one('SELECT name FROM offices WHERE id = ?', [clinic.id])).name).toBe('Health Clinic');

    const res = await admin.post('/admin/offices/' + clinic.id + '/edit').type('form').send({ name: 'Cashier' });
    expect(res.headers.location).toContain('error=');
    expect((await one('SELECT name FROM offices WHERE id = ?', [clinic.id])).name).toBe('Health Clinic');
  });

  it('deactivates and reactivates an office', async () => {
    const admin = await loginAs('admin@test.local');
    const clinic = await one("SELECT id FROM offices WHERE name = 'Health Clinic'");

    await admin.post('/admin/offices/' + clinic.id + '/toggle').type('form').send({ active: '0' });
    expect(Number((await one('SELECT is_active FROM offices WHERE id = ?', [clinic.id])).is_active)).toBe(0);

    await admin.post('/admin/offices/' + clinic.id + '/toggle').type('form').send({ active: '1' });
    expect(Number((await one('SELECT is_active FROM offices WHERE id = ?', [clinic.id])).is_active)).toBe(1);
  });
});

describe('admin assigns staff to offices', () => {
  it('moves a staff member to another office', async () => {
    const admin = await loginAs('admin@test.local');
    await admin.post('/admin/users/3/edit').type('form').send({ office_id: 2 });
    expect((await one('SELECT office_id FROM users WHERE id = 3')).office_id).toBe(2);
    // put staff1 back in the Registrar so other tests are not affected
    await admin.post('/admin/users/3/edit').type('form').send({ office_id: 1 });
    expect((await one('SELECT office_id FROM users WHERE id = 3')).office_id).toBe(1);
  });

  it('cannot assign staff to an inactive office', async () => {
    const admin = await loginAs('admin@test.local');
    const clinic = await one("SELECT id FROM offices WHERE name = 'Health Clinic'");
    await pool.query('UPDATE offices SET is_active = 0 WHERE id = ?', [clinic.id]);

    const res = await admin.post('/admin/users/3/edit').type('form').send({ office_id: clinic.id });
    expect(res.headers.location).toContain('error=');
    expect((await one('SELECT office_id FROM users WHERE id = 3')).office_id).toBe(1);
  });

  it('cannot change the office of a student', async () => {
    const admin = await loginAs('admin@test.local');
    await admin.post('/admin/users/1/edit').type('form').send({ office_id: 2 });
    expect((await one('SELECT office_id FROM users WHERE id = 1')).office_id).toBeNull();
  });

  it('student and staff cannot move staff', async () => {
    const student = await loginAs('s1@test.local');
    const staff = await loginAs('staff1@test.local');
    const a = await student.post('/admin/users/3/edit').type('form').send({ office_id: 2 });
    const b = await staff.post('/admin/users/3/edit').type('form').send({ office_id: 2 });
    expect(a.status).toBe(403);
    expect(b.status).toBe(403);
    expect((await one('SELECT office_id FROM users WHERE id = 3')).office_id).toBe(1);
  });
});

describe('admin cannot add users, and deletes only safe ones', () => {
  it('POST /admin/users does not create a user', async () => {
    const admin = await loginAs('admin@test.local');
    const res = await admin.post('/admin/users').type('form')
      .send({ full_name: 'New Person', email: 'new@test.local', password: 'password123', role: 'admin' });
    expect(res.headers.location).toContain('error=');
    expect(await count("SELECT COUNT(*) AS n FROM users WHERE email = 'new@test.local'")).toBe(0);
  });

  it('deletes a user who has no tickets', async () => {
    const admin = await loginAs('admin@test.local');
    await admin.post('/admin/users/4/delete');
    expect(await count('SELECT COUNT(*) AS n FROM users WHERE id = 4')).toBe(0);
  });

  it('does not delete a user who has tickets', async () => {
    const admin = await loginAs('admin@test.local');
    const res = await admin.post('/admin/users/1/delete');
    expect(res.headers.location).toContain('error=');
    expect(await count('SELECT COUNT(*) AS n FROM users WHERE id = 1')).toBe(1);
  });

  it('admin cannot delete their own account', async () => {
    const admin = await loginAs('admin@test.local');
    await admin.post('/admin/users/6/delete');
    expect(await count('SELECT COUNT(*) AS n FROM users WHERE id = 6')).toBe(1);
  });
});