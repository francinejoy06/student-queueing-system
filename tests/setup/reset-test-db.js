const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

module.exports = async function setup() {
  if (process.env.DB_NAME !== 'queueing_system_test') {
    throw new Error('Refusing to reset ' + process.env.DB_NAME + ' - tests must use queueing_system_test');
  }

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true
  });

  await conn.query('SET FOREIGN_KEY_CHECKS = 0');
  await conn.query('DROP TABLE IF EXISTS queue_tickets, office_ticket_counters, users, offices');
  await conn.query('SET FOREIGN_KEY_CHECKS = 1');

  let schema = fs.readFileSync(path.join(__dirname, '../../db/schema.sql'), 'utf8');
  schema = schema.replace(/^\s*CREATE DATABASE.*$/gim, '').replace(/^\s*USE\s+.*$/gim, '');
  await conn.query(schema);

  const hash = await bcrypt.hash('test-password', 10);
  await conn.query(
    `INSERT INTO users (id, email, password_hash, full_name, role, office_id) VALUES
      (1, 's1@test.local',     ?, 'Ana Reyes',        'student', NULL),
      (2, 's2@test.local',     ?, 'Marco Villanueva', 'student', NULL),
      (3, 'staff1@test.local', ?, 'Liza Bautista',    'staff',   1),
      (4, 's3@test.local',     ?, 'Jun Ocampo',       'student', NULL),
      (5, 'staff2@test.local', ?, 'Paulo Cruz',       'staff',   2),
      (6, 'admin@test.local',  ?, 'Admin Tester',     'admin',   NULL)`,
    [hash, hash, hash, hash, hash, hash]
  );

  await conn.query(
    `INSERT INTO queue_tickets (id, ticket_number, student_id, office_id, purpose, status) VALUES
      (7,  'R-007', 1, 1, 'scholarship application',    'waiting'),
      (12, 'C-012', 2, 2, 'payment of tuition balance', 'waiting')`
  );
  await conn.query('UPDATE office_ticket_counters SET last_number = 7  WHERE office_id = 1');
  await conn.query('UPDATE office_ticket_counters SET last_number = 12 WHERE office_id = 2');

  await conn.end();
};