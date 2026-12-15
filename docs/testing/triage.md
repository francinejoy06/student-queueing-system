# Student Queueing System – Defect Triage Exercise

## 1. Triage Information

This exercise evaluates 15 sample defects from another group's Campus Document Request System.

The team has a total of 16 hours to fix defects before the showcase. Defects will be prioritized based on severity, urgency, security risks, and user impact.

**Available fixing time:** 16 hours  
**Total estimated fixing time:** 27.75 hours  
**Hours to defer:** 12 hours

## 2. Prioritized Defects for the 16-Hour Window

| Order | Defect ID | Severity | Priority | Estimate (h) | Running Total (h) |
|---:|---|---|---|---:|---:|
| 1 | H-01 | Critical | P1 | 2 | 2 |
| 2 | H-04 | Critical | P1 | 1 | 3 |
| 3 | H-05 | Critical | P1 | 2 | 5 |
| 4 | H-11 | Critical | P1 | 1 | 6 |
| 5 | H-12 | Major | P1 | 1 | 7 |
| 6 | H-07 | Major | P1 | 1.5 | 8.5 |
| 7 | H-10 | Major | P1 | 0.5 | 9 |
| 8 | H-06 | Major | P1 | 1.5 | 10.5 |
| 9 | H-09 | Major | P1 | 4 | 14.5 |
| 10 | H-13 | Minor | P2 | 1 | 15.5 |
| 11 | H-02 | Trivial | P3 | 0.25 | 15.75 |

**16-hour limit:** The team uses 15.75 hours. The remaining 0.25 hour is not enough to complete another defect.

## 3. Deferred Defects and Justifications

| Defect ID | Severity | Priority | Estimate (h) | Reason for Deferral |
|---|---|---|---:|---|
| H-03 | Major | P2 | 3 | The report is used only by the office head at month end, so it can be scheduled for the next fixing period. |
| H-08 | Minor | P2 | 2 | The CSV encoding issue affects names with special characters, but the export can be improved after higher-risk defects. |
| H-14 | Minor | P2 | 2 | The time difference affects displayed submission times but does not prevent users from submitting or processing requests. |
| H-15 | Minor | P4 | 5 | Bulk import is planned for next semester and is not needed for the upcoming showcase. |

**Total deferred time: 12 hours**

## 4. Known Issues

The following defects were deferred because the team only had 16 hours available for fixing:

| Defect ID | Known Issue | Planned Action |
|---|---|---|
| H-03 | Monthly report crashes when there are no requests for a selected month. | Fix before the next monthly reporting period. |
| H-08 | Names containing ñ appear incorrectly in exported CSV files when opened in Excel. | Improve CSV encoding in the next fixing period. |
| H-14 | Staff queue displays submission times 8 hours behind Philippine time. | Correct the timezone handling before regular use. |
| H-15 | Bulk import fails for files containing more than 1,000 rows. | Schedule the fix before the bulk import feature is used next semester. |

These issues remain unresolved and should be addressed in the planned fixing periods.

## 5. Triage Summary

The team prioritized defects based on security, data protection, accessibility, performance, and user impact.

A total of 15.75 hours was allocated to the selected defects. The remaining 12 hours of work was deferred because it exceeded the available 16-hour fixing window.

Security-related issues and defects affecting important system functions were prioritized. Cosmetic and less urgent issues were scheduled for later fixing periods.

The 15 defects in this exercise belong to another group's Campus Document Request System. They are sample defects for the triage activity and are not confirmed defects in the Student Queueing System.