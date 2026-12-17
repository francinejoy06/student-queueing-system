const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const helmet = require('helmet');
const session = require('express-session');
const mysql = require('mysql2/promise');
const MySQLStore = require('express-mysql-session')(session);

const app = express();
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
  app.set('trust proxy', 1);
}

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

// Health check (placed before session middleware so health stays reachable)
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const useDbSsl =
  String(process.env.DB_SSL || '').toLowerCase() === 'true' ||
  (isProduction &&
    process.env.DB_HOST &&
    process.env.DB_HOST !== '127.0.0.1' &&
    process.env.DB_HOST !== 'localhost');

const sessionPool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'queueing_system',
  waitForConnections: true,
  connectionLimit: 5,
  connectTimeout: 10000,
  ...(useDbSsl ? { ssl: { rejectUnauthorized: false } } : {}),
});

const sessionStore = new MySQLStore(
  {
    createDatabaseTable: true,
  },
  sessionPool
);

app.use(
  session({
    key: 'queueing_sid',
    secret: process.env.SESSION_SECRET || 'dev-secret-change-me',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: isProduction,
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

// Routes
app.get('/', (req, res) => {
  const user = req.session.user;

  res.redirect(
    !user
      ? '/login'
      : user.role === 'admin'
        ? '/admin/users'
        : user.role === 'student'
          ? '/student/dashboard'
          : '/staff/dashboard'
  );
});

app.use('/', require('./routes/authRoutes'));
app.use('/student', require('./routes/studentRoutes'));
app.use('/staff', require('./routes/staffRoutes'));
app.use('/admin', require('./routes/adminRoutes'));

module.exports = app;