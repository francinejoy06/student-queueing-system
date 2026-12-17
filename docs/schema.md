# Database Schema — Student Queueing System

This document describes the tables, columns, data types, constraints, and retention rules defined in `db/schema.sql`. Local setup uses the `queueing_system` database, and the cloud deployment uses the `test` database on TiDB Cloud.

"Required" means the column cannot be `NULL`.

## Columns Reference

| Table.column | Type | Purpose | Required | Retention |
| --- | --- | --- | --- | --- |
| `offices.id` | `INT` (PK, Auto Increment) | Unique identifier of an office | Yes | While the office record is kept |
| `offices.name` | `VARCHAR(100)` (Unique) | Display name of the office | Yes | While the office record is kept |
| `offices.is_active` | `BOOLEAN` (Default `TRUE`) | Indicates whether the office is active | No | While the office record is kept |
| `users.id` | `INT` (PK, Auto Increment) | Unique identifier of a user account | Yes | Until account deletion |
| `users.full_name` | `VARCHAR(100)` | Full name of the user | Yes | Until account deletion |
| `users.email` | `VARCHAR(100)` (Unique) | Login identity | Yes | Until account deletion |
| `users.password_hash` | `VARCHAR(255)` | `bcryptjs` password hash used for authentication | Yes | Until account deletion |
| `users.role` | `ENUM('student','staff','admin')` (Default `student`) | Access role | Yes | Until account deletion |
| `users.office_id` | `INT` (FK to `offices.id`) | Assigned office of a staff member | No | Until reassignment or account deletion |
| `users.created_at` | `TIMESTAMP` | Time the account was created | No | Until account deletion |
| `queue_tickets.id` | `INT` (PK, Auto Increment) | Unique identifier of a ticket | Yes | Retained with queue history |
| `queue_tickets.ticket_number` | `VARCHAR(20)` | Ticket number shown to users | Yes | Retained with queue history |
| `queue_tickets.student_id` | `INT` (FK to `users.id`) | Student who requested the ticket | Yes | Retained with queue history |
| `queue_tickets.office_id` | `INT` (FK to `offices.id`) | Office handling the ticket | Yes | Retained with queue history |
| `queue_tickets.purpose` | `VARCHAR(255)` | Reason for the request | No | Retained with queue history |
| `queue_tickets.status` | `ENUM('waiting','serving','completed','skipped','cancelled')` (Default `waiting`) | Current queue state | No | Retained with queue history |
| `queue_tickets.created_at` | `TIMESTAMP` | Time the ticket was requested | No | Retained with queue history |
| `queue_tickets.called_at` | `TIMESTAMP` | Time the ticket was called | No | Retained with queue history |
| `office_ticket_counters.office_id` | `INT` (PK, FK to `offices.id`) | Office whose ticket sequence is tracked | Yes | While the office record is kept |
| `office_ticket_counters.last_number` | `INT` (Default `0`) | Last sequence number issued for the office | Yes | While the office record is kept |

## Relationships and Key Rules

- **Default offices:** The schema inserts Registrar, Cashier, Guidance Office, Library, and Admission Office.
- **Per-office ticket sequences:** `office_ticket_counters` keeps a separate counter for each office.
- **Ticket cancellation:** Cancelled tickets remain in `queue_tickets` with the status `cancelled`.
- **User deletion guard:** A user who has tickets cannot be deleted, so queue history stays intact.