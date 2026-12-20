# Student Queueing System

## 1. Project Description

The Student Queueing System is a web-based application that helps schools manage student queues. Students request queue tickets for school offices, staff manage the queue of their own office, and administrators manage offices and staff assignments. Each role has its own access level.

## 2. Team Members

1. Abanes, Francine Joy
2. Dimacali, Edgardo
3. Tominio, Angel

## 3. Assigned System

**System Name:** Student Queueing System

The system manages student queue tickets and provides different functions based on user roles.

## 4. Features

- User registration and login for students and staff
- Staff registration requires a registration code and the selection of an assigned office
- Password hashing using `bcryptjs`
- Session management and logout with MySQL/TiDB session store (`express-mysql-session`)
- Security headers (`helmet`), trust proxy support, and production cookie settings
- Role-based access for students, staff, and administrators
- Health check endpoint (`/health`) for deployment monitoring
- Student dashboard and queue ticket requests
- Students can edit the purpose of their own ticket or cancel it, only while the ticket is `waiting`
- Separate ticket numbering for each office, with its own letter prefix (R for Registrar, C for Cashier, G for Guidance Office, L for Library, A for Admission Office), tracked in `office_ticket_counters` with automatic row initialization when a counter row is missing
- Staff dashboard showing the queue of the staff member's assigned office (call next, complete, skip)
- Staff can edit the purpose of a ticket, but only for tickets of their own office
- Administrator office management (add offices)
- Administrator user management: assign or move a staff member to a different office, and delete users who have no tickets
- Input validation with error messages on all forms
- Automated tests with Vitest

## 5. Technologies

- Node.js
- Express.js
- EJS
- MySQL / TiDB Cloud (`mysql2/promise`)
- `express-session`
- `express-mysql-session`
- `helmet`
- `bcryptjs`
- `dotenv`
- Vitest
- HTML and CSS
- Git and GitHub

## 6. Live Cloud Deployment

- **Web Service (Render):** https://student-queueing-system.onrender.com
- **Health Endpoint:** https://student-queueing-system.onrender.com/health
- **Database:** TiDB Cloud Serverless / Starter (`test` database over TLS)

### Render Environment Variables (Do Not Commit Secrets)

Set these in Render's Environment settings:

```env
NODE_ENV=production
DB_HOST=<tidb-cloud-host>
DB_PORT=4000
DB_USER=<tidb-cloud-username>
DB_PASSWORD=<tidb-cloud-password>
DB_NAME=test
DB_SSL=true
SESSION_SECRET=<strong-random-secret>
STAFF_REGISTRATION_CODE=<staff-registration-code>
```

## 7. Local Installation

1. Install Node.js, npm, and MySQL Server (for example through XAMPP).
2. Clone the repository:

   ```bash
   git clone https://github.com/francinejoy06/student-queueing-system.git
   cd student-queueing-system
   ```

3. Install the project dependencies:

   ```bash
   npm install
   ```

## 8. Configuration

1. Create a `.env` file in the project root using `.env.example` as a guide.
2. Configure the environment variables according to your setup.

   Local MySQL example:

   ```env
   NODE_ENV=development
   PORT=3000

   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=queueing_system

   SESSION_SECRET=change-this-to-a-random-secret
   STAFF_REGISTRATION_CODE=change-this-staff-code
   ```

3. For TiDB Cloud (TLS), set `DB_PORT=4000`, `DB_NAME=test`, and `DB_SSL=true`. Leave `DB_SSL` out for a local MySQL server.
4. `DB_NAME` must match the database name created by `db/schema.sql` locally (or `test` on TiDB Cloud).
5. `STAFF_REGISTRATION_CODE` is the code a person must enter to register as staff.
6. Use a strong, private session secret.
7. Do not upload your actual `.env` file or private credentials to GitHub.

## 9. Database Setup

1. Start MySQL using your local database tool, such as XAMPP (or use your TiDB Cloud cluster for cloud deployment).
2. Open phpMyAdmin or another MySQL client (or TiDB Cloud SQL Editor).
3. Import or execute the `db/schema.sql` file.
4. Make sure the database settings in your `.env` file (or Render environment variables) match your database configuration.

The schema creates the database and the following tables:

- `users`: user accounts, password hashes, roles, and the assigned office of staff members (`office_id`).
- `offices`: office records, with an `is_active` flag.
- `office_ticket_counters`: the last ticket number used by each office. Each office has its own row, so numbering is separate per office. If a row is missing when a ticket is created, it is created automatically.
- `queue_tickets`: student queue tickets and their statuses (`waiting`, `serving`, `completed`, `skipped`, `cancelled`). A cancelled ticket keeps its record with the status `cancelled`.

Default offices: Registrar, Cashier, Guidance Office, Library, Admission Office. Administrators can add more offices from the admin pages.

## 10. How to Run

1. Open a terminal in the project folder.
2. Make sure MySQL (or TiDB Cloud) is running and the database is configured.
3. Run the seed script to create the sample accounts:

   ```bash
   node scripts/seed.js
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open the application in your browser: http://localhost:3000 (or https://student-queueing-system.onrender.com for the live Render deployment)

### Running Automated Tests

1. Create a `.env.test` file with the same settings as `.env`, but with `DB_NAME=queueing_system_test`. The test setup refuses to run on any other database name because it drops and recreates the tables.
2. Run the tests:

   ```bash
   npm test
   ```

## 11. User Accounts

Sample accounts are created by `node scripts/seed.js`:

| Role | Email | Sample Password |
|---|---|---|
| Administrator | admin@school.edu | `Admin123!` |
| Staff | staff@school.edu | `Staff123!` |
| Student | student@school.edu | `Student123!` |

**Registration and permissions:**

- **Students** register from the registration page. They can request queue tickets, view their own tickets, and edit the purpose or cancel their own ticket only while it is `waiting`. They cannot change tickets that are `serving`, `completed`, or `skipped`.
- **Staff** register from the staff registration page. They must enter the staff registration code and choose the office they are assigned to. They manage only the queue of that office: they can call the next ticket, mark a ticket as completed or skipped, and edit the purpose of tickets of their own office. They cannot manage tickets of another office and cannot edit user accounts.
- **Administrators** are created by the seed script. They can add offices, assign or move a staff member to another office, and delete users who have no tickets. A student who already has tickets cannot be deleted. They cannot add users or edit user details such as name and role.

**Reminder:** These sample credentials are for development and testing only. Do not use them for real accounts or production deployment.

The seed script uses `bcryptjs` to hash passwords before storing them in the database. Existing accounts with the same email may not be updated when the script runs again.

## 12. Project Structure

```text
student-queueing-system/
├── config/
│   └── db.js
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   ├── staffController.js
│   └── studentController.js
├── db/
│   └── schema.sql
├── docs/
│   ├── deployment/
│   │   ├── images/
│   │   ├── audit.txt
│   │   ├── deployment-record.md
│   │   ├── smoke-test.md
│   │   ├── turnover.md
│   │   └── user-guide.md
│   ├── evidence/
│   ├── testing/
│   │   ├── defect-log.md
│   │   ├── mutation-check.md
│   │   ├── test-cases.md
│   │   └── triage.md
│   ├── architecture.md
│   ├── requirements.md
│   ├── schema.md
│   └── test-plan.md
├── middleware/
│   └── auth.js
├── models/
│   ├── adminModel.js
│   ├── queueModel.js
│   └── userModel.js
├── public/
│   └── css/
│       └── app.css
├── routes/
│   ├── adminRoutes.js
│   ├── authRoutes.js
│   ├── staffRoutes.js
│   └── studentRoutes.js
├── scripts/
│   └── seed.js
├── tests/
│   ├── helpers/
│   ├── setup/
│   ├── admin.test.js
│   ├── auth.test.js
│   ├── health.test.js
│   ├── staff-queue.test.js
│   ├── student-tickets.test.js
│   └── validation.test.js
├── utils/
│   └── validation.js
├── views/
│   ├── admin/
│   ├── auth/
│   ├── partials/
│   ├── staff/
│   └── student/
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── vitest.config.js
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

## 13. Known Limitations

- Administrators cannot add or edit users. They can only move a staff member to another office or delete a user.
- A student who already has queue tickets cannot be deleted by an administrator because the tickets must stay in the database. There is no option to archive or deactivate such accounts.
- A ticket can only be edited or cancelled while it is `waiting`. Once it is `serving`, `completed`, or `skipped`, the student cannot change it.
- Staff registration is protected only by a shared registration code. There is no individual approval step from an administrator.
- Administrator accounts can only be created by the seed script.
- There is no password reset or change password feature.

## 14. AI Assistance Disclosure

AI tools were used for step-by-step development guidance, code drafts, documentation drafts, and test plan and review suggestions. The team reviewed, tested, and verified the code and documentation.

## 15. License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## 16. Known Issues and Future Improvements

- **Admin Dashboard Design:** During Round 1 critique, feedback suggested improving visual consistency on the Admin Dashboard compared to the Student and Staff dashboards. This improvement is planned but deferred in Round 2 to avoid unnecessary changes to working flows. See [Issue #31](https://github.com/francinejoy06/student-queueing-system/issues/31).
