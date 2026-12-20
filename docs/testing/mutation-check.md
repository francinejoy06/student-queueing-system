# Mutation Check — Final Laboratory 1.2

## Summary
Three deliberate code mutations were tested one at a time against the test suite (`npm test`) to verify that existing tests catch defects, then reverted so all tests pass again.

---

## Mutation 1: Registration Name Length Validation
* **File & Function:** `validateRegistration` (`utils/validators.js`)
* **Change Made:** Changed `fullName.length < 2` to `fullName.length < 1` (allowing 1-character names).
* **Failing Test:** `tests/validation.test.js > validateRegistration > rejects a name that is too short`
* **Screenshot Evidence:** ![Mutation 1 Failing Test](mutation-1-fail.png)
* **Status after Revert:** Reverted back to `fullName.length < 2`; `npm test` passed (`47/47`).

---

## Mutation 2: Authentication / Access Control
* **File & Function:** `controllers/authController.js` (or `middleware/auth.js`)
* **Change Made:** Changed HTTP status on wrong password from `401` to `200` (observed `expected 200 to be 401`).
* **Failing Test:** `tests/auth.test.js > login > wrong password is rejected with 401`
* **Screenshot Evidence:** ![Mutation 2 Failing Test](mutation-2-fail.png)
* **Status after Revert:** Reverted back to original code; `npm test` passed (`47/47`).

---

## Mutation 3: Ticket Ownership / Cancellation Rule
* **File & Function:** `cancelTicket` / ticket purpose update flow in `controllers/studentController.js`
* **Change Made:** Bypassed ownership/update validation so editing/cancelling did not persist the expected change (observed `'old purpose'` instead of `'new purpose'`).
* **Failing Test:** `tests/student-tickets.test.js > student edits own ticket purpose > can edit a waiting ticket`
* **Screenshot Evidence:** ![Mutation 3 Failing Test](mutation-3-ticket-edit-purpose.png)
* **Status after Revert:** Reverted back to original ownership/validation logic; `npm test` passed (`47/47`).