# User Guide — Student Queueing System

This guide explains how to complete core tasks in the Student Queueing System by task rather than by screen. It uses gender-fair language in the present tense and shows example actions with invented test data only.

## First-Time Login and Account Setup

### Log in to an existing account
**Purpose:** Open your role dashboard so you can view or manage queue activity.

1. Open `https://student-queueing-system.onrender.com` (or `http://localhost:3000` locally) in your browser.
2. Click the **Email** field and enter your registered email address (for example, `alex.rivera.demo@school.edu`).
3. Click the **Password** field and enter your account password.
4. Click **Log In**.

*Screenshot placeholder (invented data): Login form showing `alex.rivera.demo@school.edu`, masked password, and the **Log In** button.*

**Expected result:** You sign in successfully and redirect to the dashboard matching your role (`student`, `staff`, or `admin`).

### Register a student account
**Purpose:** Create a new student account so you can request and track queue tickets.

1. Click **Register** on the login page.
2. Click **Full Name** and enter an invented sample name such as `Alex Rivera Demo`.
3. Click **Email** and enter a sample student address such as `alex.rivera.demo@school.edu`.
4. Click **Password** and **Confirm Password**, then enter a matching password.
5. Click **Create Account** (or **Register**).

*Screenshot placeholder (invented data): Student registration form filled with `Alex Rivera Demo` and `alex.rivera.demo@school.edu`.*

**Expected result:** The system creates the student account, hashes the password, and opens the student view or login prompt without errors.

### Register a staff account
**Purpose:** Create a staff account linked to a specific office so you can process that office's queue.

1. Click the **Staff Registration** link on the registration or login area.
2. Click **Full Name** and enter an invented name such as `Jordan Santos Demo`.
3. Click **Email** and enter a sample address such as `jordan.santos.demo@school.edu`.
4. Click **Office** and select a target office (for example, `Registrar`).
5. Click **Staff Registration Code** and enter the shared staff code.
6. Click **Password** and **Confirm Password**, then enter a matching password.
7. Click **Register Staff** (or **Create Account**).

*Screenshot placeholder (invented data): Staff registration form showing `Jordan Santos Demo`, office `Registrar`, and a staff registration code.*

**Expected result:** The system creates the staff account assigned to the selected office and allows you to access that office's queue after logging in.

## Student Tasks

### Request a queue ticket
**Purpose:** Join the waiting line for a school office and receive a ticket code.

1. Click **Request Ticket** (or open the ticket request form on the student dashboard).
2. Click **Office** and choose an office such as `Registrar`.
3. Click **Purpose** and enter a sample reason such as `Request transcript of records (sample)`.
4. Click **Submit Ticket** (or **Request Ticket**).

*Screenshot placeholder (invented data): Ticket request form for `Registrar` with purpose `Request transcript of records (sample)`.*

**Expected result:** A new ticket appears in your ticket list with a letter-prefixed ticket code (such as `R-001` or `R-1`) and status `waiting`.

### Edit a waiting ticket's purpose
**Purpose:** Update the stated reason on your own ticket before staff start serving it.

1. Locate your `waiting` ticket in your ticket list.
2. Click **Edit** next to that ticket.
3. Click **Purpose** and update the text to `Update contact details (sample)`.
4. Click **Save Changes** (or **Update Purpose**).

*Screenshot placeholder (invented data): Edit purpose form for a `waiting` ticket updated to `Update contact details (sample)`.*

**Expected result:** The ticket shows the updated purpose while keeping its ticket code and `waiting` status.

### Cancel a waiting ticket
**Purpose:** Withdraw your place in line while your ticket is still `waiting`.

1. Locate your `waiting` ticket in your ticket list.
2. Click **Cancel** (or **Cancel Ticket**) next to that ticket.
3. Click **Confirm** if a confirmation prompt appears.

*Screenshot placeholder (invented data): Student ticket list showing a cancelled ticket with status `cancelled`.*

**Expected result:** The ticket status changes to `cancelled` and remains visible in your history without removing the record.

## Staff Tasks

### Call the next ticket in your assigned office
**Purpose:** Move the next `waiting` ticket for your assigned office into active service.

1. Open the staff dashboard for your assigned office.
2. Click **Call Next** on the queue controls.

*Screenshot placeholder (invented data): Staff queue view showing a ticket moved to `serving` status after clicking **Call Next**.*

**Expected result:** The earliest `waiting` ticket for your assigned office changes to `serving` so you can assist the student.

### Mark a ticket as completed or skipped
**Purpose:** Close out a ticket after assisting the student or skip a ticket when the student is not present.

1. Locate the active or target ticket in your office's queue list.
2. Click **Complete** if finished, or click **Skip** if the student does not respond.

*Screenshot placeholder (invented data): Staff queue showing updated ticket statuses (`completed` and `skipped`).*

**Expected result:** The ticket status updates to `completed` or `skipped`, and it no longer remains an active `serving` ticket.

### Edit a ticket's purpose within your assigned office
**Purpose:** Clarify or correct the purpose of a ticket belonging to your own assigned office.

1. Locate the ticket in your assigned office's queue list.
2. Click **Edit** (or **Edit Purpose**) on that ticket.
3. Click **Purpose** and enter an updated note such as `Clearance sign-off (sample)`.
4. Click **Save** (or **Update Purpose**).

*Screenshot placeholder (invented data): Staff purpose editor showing `Clearance sign-off (sample)` for a ticket in the assigned office.*

**Expected result:** The ticket displays the revised purpose while staying inside your assigned office's queue.

## Administrator Tasks

### Add a new service office
**Purpose:** Create a new office with its own ticket prefix so students can request tickets for it.

1. Open the administrator office management area.
2. Click **Office Name** and enter an invented office name such as `Admission Office`.
3. Click **Prefix** (or **Ticket Prefix**) and enter a unique prefix such as `A`.
4. Click **Add Office** (or **Save Office**).

*Screenshot placeholder (invented data): Admin office form with `Admission Office` and prefix `A`.*

**Expected result:** The new active office appears in the office list and its ticket counter starts separately from other offices.

### Assign or move a staff member to another office
**Purpose:** Reassign a staff account to a different office so their queue view matches their current assignment.

1. Open the administrator user management view.
2. Locate the staff member (such as `Jordan Santos Demo`).
3. Click the **Office** dropdown next to that staff member and choose a new office (such as `Cashier`).
4. Click **Update** (or **Save**).

*Screenshot placeholder (invented data): Admin user table showing `Jordan Santos Demo` reassigned to `Cashier`.*

**Expected result:** The staff member's assigned office updates to the selected office, and their staff dashboard shows that office's queue.

### Delete a user account with no tickets
**Purpose:** Remove an account that has no associated queue tickets.

1. Open the administrator user management view.
2. Locate a user who has no queue tickets.
3. Click **Delete** next to that user and confirm if prompted.

*Screenshot placeholder (invented data): Admin user list after deleting a user account that had no tickets.*

**Expected result:** The user account is removed from the list; if a student already has tickets, the system blocks deletion to preserve ticket history.

## Troubleshooting

| Problem you hit | What to check and do |
| --- | --- |
| The site takes up to a minute to load or shows a cold-start delay | Wait for the free Render web service instance to wake up, then refresh the page. |
| Logging in immediately logs you out or fails on refresh | Confirm `NODE_ENV=production` is set on Render, `trust proxy` is enabled, and the database session store (`express-mysql-session`) connects over TLS (`DB_SSL=true`). |
| Database connection or SSL error appears in logs | Check `DB_HOST`, `DB_PORT=4000`, `DB_USER`, `DB_PASSWORD`, `DB_NAME=test`, and `DB_SSL=true` in Render environment settings, and confirm TiDB Cloud allows the connection. |
| Staff registration is rejected | Check that you selected an office and entered the matching `STAFF_REGISTRATION_CODE`. |
| Cannot edit or cancel a ticket as a student | Confirm the ticket status is still `waiting`; tickets that are `serving`, `completed`, or `skipped` cannot be edited or cancelled by students. |
| Cannot delete a student account as an administrator | Check whether the student already owns queue tickets; accounts with tickets cannot be deleted. |
