# Mutation Check — Final Laboratory 1.2

## Summary
Three deliberate code mutations were tested one at a time against the test suite (`npm test`) to verify that existing tests catch defects, then reverted so all tests pass again.

---

## Mutation 1: Registration Name Length Validation
* **File & Function:** `validateRegistration`
* **Change Made:** Changed `fullName.length < 2` to `fullName.length < 1` (allowing 1-character names).
* **Failing Test:** `<paste exact test name from tests/validation.test.js that failed>`
* **Screenshot Evidence:** `![Mutation 1 Failing Test](screenshots/mutation-1-fail.png)` ![alt text](image.png)
* **Status after Revert:** Reverted back to `fullName.length < 2`; `npm test` passed (`47/47`).

---

## Mutation 2: Authentication / Access Control
* **File & Function:** `<e.g., controllers/authController.js or middleware/auth.js>`
* **Change Made:** `<e.g., changed 401 status on wrong password to 200>`
* **Failing Test:** `<paste exact test name from tests/auth.test.js that failed>`
* **Screenshot Evidence:** `![Mutation 2 Failing Test](screenshots/mutation-2-fail.png)`![alt text](image-1.png)
* **Status after Revert:** Reverted back to original code; `npm test` passed (`47/47`).

---

## Mutation 3: Ticket Ownership / Cancellation Rule
* **File & Function:** `cancelTicket` in `controllers/studentController.js`
* **Change Made:** Changed `Number(ticket.student_id) !== studentId` to `false` (bypassing ownership check).
* **Failing Test:** `<paste exact test name from tests/student-tickets.test.js that failed>`
* **Screenshot Evidence:** `![Mutation 3 Failing Test](screenshots/mutation-3-fail.png)` ![alt text](image-2.png)
* **Status after Revert:** Reverted back to `Number(ticket.student_id) !== studentId`; `npm test` passed (`47/47`).
