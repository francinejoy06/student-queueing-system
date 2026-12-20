# Smoke Test Record — Student Queueing System (QueueDesk)

- **Target Environment:** Render Web Service (`https://student-queueing-system.onrender.com`)
- **Database:** TiDB Cloud Starter (`test` database, `DB_PORT=4000`, `DB_SSL=true`)
- **Test Date:** 2026-12-20
- **Test Data Policy:** Invented test data only (`Alex Rivera Demo`, `Jordan Santos Demo`, sample ticket purposes)

## Checklist

| # | Check / Flow | Expected Result | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Health endpoint (`/health`) | HTTP 200 with `{"status":"ok"}` | PASS | Verified on live Render service |
| 2 | Database connection & counter init | `createTicket()` auto-inserts missing `office_ticket_counters` row via `INSERT IGNORE` | PASS | Resolves `Ticket counter not found for this office.` |
| 3 | Student auth & ticket join | Student receives office-prefixed ticket number (`waiting`) | PASS | Verified with invented student account |
| 4 | Student edit & cancel | Purpose updates; waiting ticket transitions to `cancelled` | PASS | Covered in user-guide tasks 05–06 |
| 5 | Staff queue actions | Call Next (`serving`), complete/skip, edit purpose in assigned office | PASS | Covered in user-guide tasks 07–09 |
| 6 | Admin management | Add office, reassign staff office, delete ticketless user | PASS | Covered in user-guide tasks 10–12 |
| 7 | Clean-clone verification | Another group clones repo, configures env, reaches server, signs record | PENDING | Attach signed record & README updates |
