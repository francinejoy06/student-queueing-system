# System Architecture — Student Queueing System

## Request and View Flow

The application follows a layered Express.js structure. Incoming requests pass through security and session middleware, match a route handler, query or update MySQL/TiDB Cloud through models, and render EJS views (or return JSON for `/health`).

```text
Data and Model Flow:
Browser -> Middleware (helmet, session) -> Routes -> Controllers -> Models -> MySQL / TiDB Cloud

View Rendering Flow:
Browser -> Routes -> Controllers -> EJS Views (views/partials + role views + public/css) -> Browser
```

## Folder Responsibilities

### `config/`

Holds database and environment configuration helpers such as `db.js`, which reads environment variables (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL`) and creates the MySQL/TiDB connection pool. Keeping connection setup in one place prevents hard-coded credentials across controllers and models.

### `controllers/`

Contains request handlers for each domain (`authController.js`, `studentController.js`, `staffController.js`, `adminController.js`). Controllers validate form input, read session state, call model functions, handle errors cleanly, and render views or redirect responses without embedding raw SQL queries.

### `db/`

Stores database definition scripts such as `schema.sql`, which creates the `offices`, `users`, `office_ticket_counters`, and `queue_tickets` tables and constraints. Keeping schema definitions here allows repeatable setup on both local MySQL and TiDB Cloud.

### `docs/`

Stores project documentation, requirements, testing plans, and deployment/turnover records (`requirements.md`, `test-plan.md`, `architecture.md`, `schema.md`, and `deployment/` files). This keeps technical notes and verification evidence organized alongside the codebase.

### `middleware/`

Contains reusable Express middleware such as `auth.js` for authentication and role-based access checks. Route handlers use these guards so students, staff, and administrators can only access authorized actions and offices.

### `models/`

Encapsulates database queries and transactional logic (`userModel.js`, `queueModel.js`, `adminModel.js`). Isolating SQL operations in models keeps controllers readable and centralizes ticket numbering, status transitions, and user/office queries.

### `public/`

Serves static client-side assets such as the stylesheet `public/css/app.css` through `express.static`. No server-side business logic or secret configuration belongs in this folder.

### `routes/`

Maps HTTP methods and URL paths (`authRoutes.js`, `studentRoutes.js`, `staffRoutes.js`, `adminRoutes.js`) to middleware and controller actions. Keeping route definitions modular makes endpoints easy to trace and maintain.

### `scripts/`

Contains standalone utility scripts such as `seed.js`, which creates the sample administrator and student accounts using `bcryptjs`. These scripts run on demand rather than on every web request.

### `views/`

Contains EJS templates grouped by area (`auth/`, `student/`, `staff/`, `admin/`, and shared `partials/`). Views focus on presenting data, forms, and status messages passed by controllers rather than running database queries.