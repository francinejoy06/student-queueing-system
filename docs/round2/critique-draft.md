# Round 2 Critique — Counterpart Group System

**System:** Student Queueing System

**Testing Date:** December 19, 2026

**Testing Duration:** 30 Minutes

**Testing Environment:** Deployed System on Render

---

## 1. Round 1 Critique Verification

| Original Critique | Verification Result | Evidence |
|---|---|---|
| Previous Round 1 feedback | Reviewed during testing | Actual verification evidence to be attached |

## 2. Critique Findings

### Finding R2-01 — Missing Required Field Validation

**Steps**
1. Open the student ticket request page.
2. Leave the purpose field empty.
3. Click the Submit button.

**Result:** The system accepts the request even though the purpose field is empty.

**Violates:** Input validation and data integrity requirements.

**Severity:** Minor

**Recommend:** Make the purpose field required and display a clear validation message when it is empty.

---

### Finding R2-02 — Unauthorized Access to Staff Dashboard

**Steps**
1. Log in using a student account.
2. Enter the staff dashboard URL directly in the browser.
3. Press Enter to access the page.

**Result:** The system displays the staff dashboard to the student account.

**Violates:** Role-Based Access Control (RBAC) and authorization requirements.

**Severity:** Critical

**Recommend:** Implement server-side role verification to prevent students from accessing staff-only pages.

---

### Finding R2-03 — No Character Limit for Purpose Field

**Steps**
1. Open the ticket request form.
2. Enter more than 255 characters in the purpose field.
3. Submit the form.

**Result:** The system accepts the input without displaying a character limit warning.

**Violates:** Input validation and data integrity requirements.

**Severity:** Minor

**Recommend:** Apply a maximum character limit and provide a validation message when the limit is exceeded.

---

### Finding R2-04 — Missing CSRF Protection

**Steps**
1. Open the ticket request form.
2. Inspect the form for a CSRF token.
3. Attempt a state-changing submission without a valid token.

**Result:** The system accepts the request without validating a CSRF token.

**Violates:** Cross-Site Request Forgery (CSRF) protection requirements.

**Severity:** Critical

**Recommend:** Implement CSRF token validation for all state-changing requests.

---

## 3. Testing Summary

| Category | Result |
|---|---:|
| Total Sample Findings | 4 |
| Critical | 2 |
| Major | 0 |
| Minor | 2 |
| Trivial | 0 |

## 4. Overall Evaluation

The counterpart system provides its main queueing functions but may need improvements in input validation, access control, and security protection. Addressing these issues can improve the system's reliability, usability, and security.

## 5. Recommendations

1. Improve validation of required fields.
2. Strengthen role-based access control.
3. Apply appropriate character limits to user inputs.
4. Implement CSRF protection.
5. Perform additional security testing to identify possible vulnerabilities.