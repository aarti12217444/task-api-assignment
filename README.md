# Bug Report

## Bug 1: Incorrect pagination offset
File: src/services/taskService.js

Issue:
Pagination used:
page * limit

Why it's wrong:
Page 1 skipped first records and started from second page data.

Fix:
Changed to:
(page - 1) * limit

---

## Bug 2: Inexact status filtering
File: src/services/taskService.js

Issue:
Used .includes(status)

Why it's wrong:
Partial matching can return unintended results. Filtering should be exact.

Fix:
Changed to strict equality:
t.status === status

---

## Bug 3: Completing task changed priority
File: src/services/taskService.js

Issue:
completeTask forced priority = medium

Why it's wrong:
Completing a task should only change completion state, not business priority.

Fix:
Removed forced priority overwrite.


# PATCH /tasks/:id/assign

Implemented a new endpoint to assign tasks to a user.

## Design Decisions
- Used PATCH because only one field is updated.
- Validates assignedTo as a required non-empty string.
- Returns 404 if task does not exist.
- Returns updated task object on success.

## Edge Cases Handled
- Empty assignedTo
- Missing task id

  ## Added by Submission
- Test suite with Jest + Supertest
- Fixed pagination logic
- Fixed status filter logic
- Fixed completion mutation bug
- Added PATCH /tasks/:id/assign
