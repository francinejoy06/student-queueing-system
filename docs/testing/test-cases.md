# Student Queueing System – Test Cases

## 1. Test Information

| Item | Details |
|---|---|
| Project | Student Queueing System |
| Testing Type | Manual Testing |
| Testing Environment | Localhost |
| Application URL | http://localhost:3000 |
| Database | MySQL |
| Browser | Google Chrome |
| Test Status | In Progress |

## 2. Test Accounts

All accounts below are test accounts created for this laboratory.

| Account ID | Email | Role |
|---|---|---|
| S1 | teststudent1@example.com | Student |
| S2 | teststudent2@example.com | Student |
| ST1 | teststaff1@example.com | Staff |
| A1 | testadmin1@example.com | Admin |

## 3. Test Case Categories

- **Functional:** Checks whether a feature works as expected.
- **Boundary:** Checks minimum and maximum input limits.
- **Negative:** Checks how the system handles invalid input or actions.
- **Security:** Checks access restrictions and protection of user data.
- **Accessibility:** Checks whether the system can be used through keyboard navigation.

## 4. Test Cases

Each test case will include its ID, requirement, category, precondition, test steps, test data, expected result, actual result, status, and evidence.

### TC-01 – Student Login with Valid Credentials

- **Requirement ID:** FR-03, UC-02
- **Category:** Functional
- **Precondition:** S1 account exists and is not currently signed in.
- **Steps:**
  1. Open `/login`.
  2. Enter the S1 email and correct password.
  3. Submit the form.
- **Test Data:** `teststudent1@example.com` and the correct S1 password.
- **Expected Result:** The system creates a session and redirects S1 to the student page.
- **Actual Result:** Not yet recorded.
- **Status:** Not Run
- **Evidence:** `TC-01-student-login.png`

### TC-02 – Student Login with Incorrect Password

- **Requirement ID:** FR-02, FR-03, UC-02
- **Category:** Negative
- **Precondition:** S1 account exists and is signed out.
- **Steps:**
  1. Open `/login`.
  2. Enter the S1 email and an incorrect password.
  3. Submit the form.
- **Test Data:** `teststudent1@example.com` and `WrongPassword123!`
- **Expected Result:** The system rejects the login and displays an error message.
- **Actual Result:** Not yet recorded.
- **Status:** Not Run
- **Evidence:** `TC-02-invalid-login.png`

### TC-03 – Student Requests a Queue Ticket

- **Requirement ID:** FR-05, FR-06, FR-07, UC-03
- **Category:** Functional
- **Precondition:** S1 is signed in and at least one office is active.
- **Steps:**
  1. Open `/student/queue/add`.
  2. Select an active office.
  3. Enter a purpose.
  4. Submit the request.
  5. Open the student dashboard.
- **Test Data:** S1; active Cashier office; purpose: `Enrollment assistance test`.
- **Expected Result:** The system saves a new ticket with a unique number and `waiting` status, and displays it on S1's dashboard.
- **Actual Result:** Not yet recorded.
- **Status:** Not Run
- **Evidence:** `TC-03-create-ticket.png`

### TC-04 – Student Cannot Edit Another Student's Ticket

- **Requirement ID:** FR-07, NFR-02, NFR-05
- **Category:** Security
- **Precondition:** S1 owns ticket ID `26`; S2 is signed in.
- **Steps:**
  1. Sign in as S2.
  2. Attempt to edit ticket ID `26` using the edit-purpose request.
  3. Check the response and redirected page.
- **Test Data:** Ticket ID `26`; purpose: `Unauthorized test edit`.
- **Expected Result:** The system rejects the request. S2 must not be able to edit S1's ticket.
- **Actual Result:** The request was rejected and redirected to the student dashboard with the message `Ticket not found.`
- **Status:** Pass
- **Evidence:** `TC-04-unauthorized-edit.png`

### TC-05 – Student Cannot Cancel Another Student's Ticket

- **Requirement ID:** FR-07, NFR-02, NFR-05
- **Category:** Security
- **Precondition:** S1 owns ticket ID `26`; S2 is signed in.
- **Steps:**
  1. Sign in as S2.
  2. Attempt to cancel ticket ID `26`.
  3. Check the response and redirected page.
- **Test Data:** Ticket ID `26`.
- **Expected Result:** The system rejects the request. S2 must not be able to cancel S1's ticket.
- **Actual Result:** The request was rejected and redirected to the student dashboard with the message `Ticket not found.`
- **Status:** Pass
- **Evidence:** `TC-05-unauthorized-cancel.png`


### TC-06 – Student Edits Own Waiting Ticket

- **Requirement ID:** FR-07, NFR-06
- **Category:** Functional
- **Precondition:** S1 is signed in and owns a waiting ticket.
- **Steps:**
  1. Open the student dashboard.
  2. Select the edit-purpose option for the student's ticket.
  3. Enter a new purpose and submit.
- **Test Data:** Ticket ID `26`; purpose: `Request for enrollment assistance - Testing`.
- **Expected Result:** The ticket purpose is updated successfully.
- **Actual Result:** S1 successfully edited the purpose of the ticket.
- **Status:** Pass
- **Evidence:** `TC-06-edit-own-ticket.png`

### TC-07 – Staff Views the Queue

- **Requirement ID:** FR-08, FR-09
- **Category:** Functional
- **Precondition:** ST1 is signed in and a ticket exists in the queue.
- **Steps:**
  1. Sign in as ST1.
  2. Open the staff dashboard.
  3. Check the displayed queue.
- **Test Data:** Staff account ST1; ticket `C-018`.
- **Expected Result:** The staff dashboard displays the queue and its ticket information.
- **Actual Result:** The staff dashboard displayed ticket `C-018`.
- **Status:** Pass
- **Evidence:** `TC-07-staff-queue.png`

### TC-08 – Administrator Accesses User Management

- **Requirement ID:** FR-04, FR-13
- **Category:** Functional
- **Precondition:** A1 is signed in as an administrator.
- **Steps:**
  1. Sign in as A1.
  2. Open the admin dashboard.
  3. Check whether User Management is accessible.
- **Test Data:** Admin account A1.
- **Expected Result:** The administrator can access the User Management page.
- **Actual Result:** User Management was visible on the admin dashboard.
- **Status:** Pass
- **Evidence:** `TC-08-admin-user-management.png`

### TC-09 – Student Views Own Ticket

- **Requirement ID:** FR-07, UC-04, NFR-05
- **Category:** Functional
- **Precondition:** S1 is signed in and owns at least one ticket.
- **Steps:**
  1. Open `/student/dashboard`.
  2. Check the ticket information displayed.
- **Test Data:** S1; ticket `C-018`.
- **Expected Result:** The student's own ticket is displayed with its number and status.
- **Actual Result:** Ticket `C-018` was displayed on S1's dashboard.
- **Status:** Pass
- **Evidence:** `TC-09-student-ticket.png`

### TC-10 – Office Ticket Number Increments

- **Requirement ID:** FR-06
- **Category:** Boundary
- **Precondition:** S1 is signed in and the Cashier office has an existing ticket.
- **Steps:**
  1. Create a ticket for the Cashier office.
  2. Create another ticket for the same office.
  3. Compare the generated ticket numbers.
- **Test Data:** Cashier tickets `C-018` and `C-019`.
- **Expected Result:** Each ticket receives a unique ticket number.
- **Actual Result:** The next ticket number changed from `C-018` to `C-019`.
- **Status:** Pass
- **Evidence:** `TC-10-ticket-number-increment.png`


### TC-11 – Submit a Ticket with an Empty Purpose

- **Requirement ID:** FR-05, UC-03
- **Category:** Functional
- **Precondition:** S1 is signed in and at least one office is active.
- **Steps:**
  1. Open the ticket request form.
  2. Select an active office.
  3. Leave the purpose field empty.
  4. Submit the request.
- **Test Data:** Active Cashier office; empty purpose.
- **Expected Result:** The system accepts the request because the purpose field is optional and saves the ticket with `waiting` status.
- **Actual Result:** The system accepted the ticket with an empty purpose.
- **Status:** Pass
- **Evidence:** `TC-11-empty-purpose.png`

### TC-12 – Submit a Purpose with Exactly 255 Characters

- **Requirement ID:** FR-05
- **Category:** Boundary
- **Precondition:** S1 is signed in and an active office is available.
- **Steps:**
  1. Open the ticket request form.
  2. Select an active office.
  3. Enter exactly 255 characters in the purpose field.
  4. Submit the request.
- **Test Data:** `X` repeated 255 times.
- **Expected Result:** The system accepts the purpose and saves the ticket.
- **Actual Result:** The system accepted the 255-character purpose.
- **Status:** Pass
- **Evidence:** `TC-12-purpose-255-characters.png`

### TC-13 – Submit a Purpose with 256 Characters

- **Requirement ID:** FR-05, FR-02, UC-03
- **Category:** Boundary
- **Precondition:** S1 is signed in and an active office is available.
- **Steps:**
  1. Open the ticket request form.
  2. Select an active office.
  3. Enter 256 characters in the purpose field.
  4. Submit the request.
- **Test Data:** `X` repeated 256 times.
- **Expected Result:** The system rejects the request and displays an error stating that the purpose must not exceed 255 characters. No ticket is saved.
- **Actual Result:** The system displayed `Purpose must be 255 characters or fewer.`
- **Status:** Pass
- **Evidence:** `TC-13-purpose-256-characters.png`

### TC-14 – Navigate the Application Using a Keyboard

- **Requirement ID:** NFR-06
- **Category:** Accessibility
- **Precondition:** The user is signed in and can access the student dashboard.
- **Steps:**
  1. Use the keyboard to navigate the page.
  2. Use Tab and Shift + Tab to move between interactive elements.
  3. Check whether the focused elements can be identified.
- **Test Data:** Laptop keyboard.
- **Expected Result:** Interactive elements can be reached and identified using keyboard navigation.
- **Actual Result:** The user successfully navigated using the keyboard.
- **Status:** Pass
- **Evidence:** `TC-14-keyboard-navigation.png`

### TC-15 – Refresh the Dashboard After Creating a Ticket

- **Requirement ID:** FR-06, FR-07, NFR-08
- **Category:** Negative
- **Precondition:** S1 is signed in and has created a ticket.
- **Steps:**
  1. Open the student dashboard.
  2. Record the displayed ticket count.
  3. Press Ctrl + R to refresh the page.
  4. Compare the ticket count before and after refreshing.
- **Test Data:** Ticket purpose: `Duplicate submission test`.
- **Expected Result:** Refreshing the dashboard does not create another ticket. The existing ticket remains saved.
- **Actual Result:** The ticket count remained the same after refreshing.
- **Status:** Pass
- **Evidence:** `TC-15-refresh-dashboard.png`


## 5. Requirements Coverage Checklist

### Functional Requirements

| Requirement ID | Description | Test Case | Coverage |
|---|---|---|---|
| FR-01 | Student registration | To be added | Not Covered |
| FR-02 | Input validation | TC-02, TC-13 | Partial |
| FR-03 | Sign in and sign out | TC-01, TC-02 | Partial |
| FR-04 | Role-based access | TC-04, TC-05, TC-08 | Partial |
| FR-05 | Request a ticket | TC-03, TC-11, TC-12, TC-13 | Partial |
| FR-06 | Ticket number and status | TC-03, TC-10, TC-15 | Partial |
| FR-07 | View tickets | TC-04, TC-05, TC-06, TC-09 | Partial |
| FR-08 | Staff dashboard | TC-07 | Partial |
| FR-09 | Queue list and filters | To be added | Not Covered |
| FR-10 | Call next | To be added | Not Covered |
| FR-11 | Complete or skip | To be added | Not Covered |
| FR-12 | Add, edit, and delete tickets | To be added | Not Covered |
| FR-13 | Account administration | TC-08 | Partial |
| FR-14 | Office management | To be added | Not Covered |

### Non-Functional Requirements

| Requirement ID | Description | Test Case | Coverage |
|---|---|---|---|
| NFR-01 | Password and data security | To be added | Not Covered |
| NFR-02 | Protected pages | TC-04, TC-05 | Partial |
| NFR-03 | Secrets management | To be added | Not Covered |
| NFR-04 | Database foreign keys | To be added | Not Covered |
| NFR-05 | Student data privacy | TC-04, TC-05, TC-09 | Partial |
| NFR-06 | Form usability and accessibility | TC-13, TC-14 | Partial |
| NFR-07 | Code structure | To be added | Not Covered |
| NFR-08 | Data persistence | TC-15 | Partial |

**Note:** Partial means the current test cases cover only some aspects of the requirement. Not Covered means no test case has been documented for that requirement yet.


### TC-16 – Register a New Student

- **Requirement ID:** FR-01, FR-02, UC-01
- **Category:** Functional
- **Precondition:** Visitor is signed out and the test email is not yet registered.
- **Steps:**
  1. Open `/signup`.
  2. Enter a valid name, email, password, and password confirmation.
  3. Submit the registration form.
- **Test Data:**
  - Name: `Test Student Three`
  - Email: `teststudent3@example.com`
  - Password: Valid test password
  - Confirm Password: Same password
- **Expected Result:** The account is created with the `student` role, and the user can access the student dashboard after signing in.
- **Actual Result:** Registration succeeded, and the application displayed the student dashboard.
- **Status:** Pass
- **Evidence:** `TC-16-student-registration.png`


### TC-17 – Register Using an Existing Email

- **Requirement ID:** FR-02, UC-01
- **Category:** Negative
- **Precondition:** The email `teststudent3@example.com` is already registered.
- **Steps:**
  1. Open `/signup`.
  2. Enter a different name.
  3. Enter the already registered email.
  4. Enter a valid password and confirmation.
  5. Submit the form.
- **Test Data:** `teststudent3@example.com`
- **Expected Result:** The system rejects the registration and displays an error explaining that the email already exists.
- **Actual Result:** The system displayed `An account with that email already exists. Sign in instead.`
- **Status:** Pass
- **Evidence:** `TC-17-duplicate-email.png`


### TC-18 – Register with Mismatched Passwords

- **Requirement ID:** FR-02, UC-01
- **Category:** Negative
- **Precondition:** Visitor is signed out and the email is not registered.
- **Steps:**
  1. Open `/signup`.
  2. Enter a valid name and unused email.
  3. Enter a password.
  4. Enter a different password in the confirmation field.
  5. Submit the form.
- **Test Data:**
  - Email: `teststudent4@example.com`
  - Password: `TestPassword123!`
  - Confirm Password: `DifferentPassword123!`
- **Expected Result:** The system rejects the registration and displays a password mismatch error.
- **Actual Result:** The system displayed `The passwords do not match.`
- **Status:** Pass
- **Evidence:** `TC-18-password-mismatch.png`


### TC-19 – Sign Out and Verify Session Destruction

- **Requirement ID:** FR-03, FR-04, NFR-02
- **Category:** Security
- **Precondition:** A student is signed in.
- **Steps:**
  1. Open the student dashboard.
  2. Click Logout.
  3. Manually open `/student/dashboard`.
- **Test Data:** Signed-in student account.
- **Expected Result:** The system destroys the session and redirects the user to the login page when accessing a protected student page.
- **Actual Result:** After logout, accessing `/student/dashboard` redirected to the login page.
- **Status:** Pass
- **Evidence:** `TC-19-logout-session.png`


### TC-20 – Student Cannot Access Staff Dashboard

- **Requirement ID:** FR-04, NFR-02
- **Category:** Security
- **Precondition:** S1 is signed in as a student.
- **Steps:**
  1. Sign in using S1.
  2. Manually enter `/staff/dashboard` in the browser.
  3. Observe the response.
- **Test Data:** Student account S1.
- **Expected Result:** The system denies access to the staff dashboard.
- **Actual Result:** The system displayed `Access denied: You do not have permission to view this page.`
- **Status:** Pass
- **Evidence:** `TC-20-student-denied-staff.png`


### TC-21 – Student Cannot Access Admin User Management

- **Requirement ID:** FR-04, NFR-02
- **Category:** Security
- **Precondition:** S1 is signed in as a student.
- **Steps:**
  1. Sign in using S1.
  2. Manually open `/admin/users`.
  3. Observe the response.
- **Test Data:** Student account S1.
- **Expected Result:** The system denies access to the administrator's User Management page.
- **Actual Result:** The system displayed `Access denied: You do not have permission to view this page.`
- **Status:** Pass
- **Evidence:** `TC-21-student-denied-admin.png`


### TC-22 – Staff Cannot Access Admin User Management

- **Requirement ID:** FR-04, NFR-02
- **Category:** Security
- **Precondition:** ST1 is signed in as a staff member.
- **Steps:**
  1. Sign in using ST1.
  2. Manually open `/admin/users`.
  3. Observe the response.
- **Test Data:** Staff account ST1.
- **Expected Result:** The system denies staff access to the administrator's User Management page.
- **Actual Result:** The system displayed `Access denied: You do not have permission to view this page.`
- **Status:** Pass
- **Evidence:** `TC-22-staff-denied-admin.png`


### TC-23 – Staff Calls the Next Ticket

- **Requirement ID:** FR-10, UC-05
- **Category:** Functional
- **Precondition:** ST1 is signed in, a waiting ticket exists, and no ticket is currently being served in that office.
- **Steps:**
  1. Open the Staff Queue page.
  2. Select the office containing a waiting ticket.
  3. Click `Call Next Student`.
  4. Observe the ticket status and available action.
- **Test Data:** Staff account ST1; oldest waiting ticket.
- **Expected Result:** The oldest waiting ticket changes to `serving`, and the staff interface displays the appropriate action for the serving ticket.
- **Actual Result:** After clicking `Call Next Student`, the ticket changed to serving and the `Mark Served` button appeared.
- **Status:** Pass
- **Evidence:** `TC-23-call-next-ticket.png`


### TC-24 – Complete a Serving Ticket

- **Requirement ID:** FR-11, UC-06
- **Category:** Functional
- **Precondition:** ST1 is signed in and a ticket has `serving` status.
- **Steps:**
  1. Open the Staff Queue page.
  2. Locate the serving ticket.
  3. Click `Mark Served`.
  4. Check the ticket status and queue actions.
- **Test Data:** Serving ticket from TC-23.
- **Expected Result:** The ticket status changes to `completed`, and the queue allows the staff member to call the next waiting ticket.
- **Actual Result:** After marking the ticket served, the `Call Next Student` action became available again.
- **Status:** Pass (verify the completed status in the ticket record if possible).
- **Evidence:** `TC-24-complete-ticket.png`


### TC-25 – Skip a Serving Ticket

- **Requirement ID:** FR-11, UC-06
- **Category:** Functional
- **Precondition:** ST1 is signed in and a ticket has `serving` status.
- **Steps:**
  1. Open the Staff Queue page.
  2. Call the next waiting ticket.
  3. Click `Skip` on the serving ticket.
  4. Observe the ticket status.
- **Test Data:** Staff account ST1; serving ticket.
- **Expected Result:** The ticket status changes to `skipped`.
- **Actual Result:** The system displayed `Ticket marked as skipped`.
- **Status:** Pass
- **Evidence:** `TC-25-skip-ticket.png`


### TC-26 – Staff Adds a Ticket

- **Requirement ID:** FR-12
- **Category:** Functional
- **Precondition:** ST1 is signed in and an active office is available.
- **Steps:**
  1. Open the Staff Queue page.
  2. Select Add Ticket.
  3. Select an active office.
  4. Enter a purpose.
  5. Submit the form.
- **Test Data:** Purpose: `Staff-created test ticket`.
- **Expected Result:** The system creates a new ticket with `waiting` status.
- **Actual Result:** Staff successfully created a ticket.
- **Status:** Pass (confirm its waiting status in the queue).
- **Evidence:** `TC-26-staff-add-ticket.png`


### TC-28 – Staff Deletes a Waiting Ticket

- **Requirement ID:** FR-12
- **Category:** Functional
- **Precondition:** ST1 is signed in and a waiting test ticket exists.
- **Steps:**
  1. Open the Staff Queue page.
  2. Find a waiting ticket.
  3. Click Delete.
  4. Confirm deletion if prompted.
  5. Check the queue.
- **Test Data:** Staff-created test ticket.
- **Expected Result:** The selected waiting ticket is deleted and no longer appears in the queue.
- **Actual Result:** Staff successfully deleted the test ticket.
- **Status:** Pass
- **Evidence:** `TC-28-staff-delete-ticket.png`


### TC-29 – Admin Adds an Office

- **Requirement ID:** FR-14, UC-08
- **Category:** Functional
- **Precondition:** A1 is signed in as an administrator.
- **Steps:**
  1. Open the Admin Dashboard.
  2. Navigate to Office Management.
  3. Select Add Office.
  4. Enter a new office name.
  5. Save the office.
- **Test Data:** A unique test office name.
- **Expected Result:** The system saves the new office and displays it in the office list.
- **Actual Result:** The administrator was able to add an office.
- **Status:** Pass (verify that the office appears in the list).
- **Evidence:** `TC-29-admin-add-office.png`


### TC-30 – Admin Adds Duplicate Office Name

- **Requirement ID:** FR-14
- **Category:** Negative
- **Precondition:** A1 is signed in as an administrator. An office with the same name already exists.
- **Steps:**
  1. Open Office Management.
  2. Select Add Office.
  3. Enter an existing office name.
  4. Submit the form.
- **Test Data:** The office name created in TC-29.
- **Expected Result:** The system rejects the duplicate office name.
- **Actual Result:** The system displayed "Office name already exists."
- **Status:** Pass
- **Evidence:** `TC-30-duplicate-office-name.png`


### TC-31 – Admin Renames an Office

- **Requirement ID:** FR-14
- **Category:** Functional
- **Precondition:** A1 is signed in as an administrator.
- **Steps:**
  1. Open Office Management.
  2. Select an existing office.
  3. Change its name.
  4. Save the changes.
- **Test Data:** A new unique office name.
- **Expected Result:** The system saves the updated office name.
- **Actual Result:** The administrator was able to rename and save the office.
- **Status:** Pass
- **Evidence:** `TC-31-rename-office.png`


### TC-32 – Admin Deactivates an Office

- **Requirement ID:** FR-14
- **Category:** Functional
- **Precondition:** A1 is signed in as an administrator.
- **Steps:**
  1. Open Office Management.
  2. Select an active office.
  3. Click Deactivate.
- **Test Data:** The renamed office from TC-31.
- **Expected Result:** The office becomes inactive.
- **Actual Result:** The system displayed "Office deactivated."
- **Status:** Pass
- **Evidence:** `TC-32-deactivate-office.png`


### TC-33 – Admin Reactivates an Office

- **Requirement ID:** FR-14
- **Category:** Functional
- **Precondition:** A1 is signed in as an administrator. The office is inactive.
- **Steps:**
  1. Open Office Management.
  2. Find the inactive office.
  3. Click Activate or Reactivate.
- **Expected Result:** The office becomes active again.
- **Actual Result:** The administrator was able to activate the office.
- **Status:** Pass
- **Evidence:** `TC-33-reactivate-office.png`
