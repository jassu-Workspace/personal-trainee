# Bug/Issue Log — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Overview

This document tracks all bugs, technical debt, and feature requests during development. It serves as the single source of truth for issues that need to be addressed.

---

## 2. Issue Categories

| Category | Description |
|----------|-------------|
| **Bug** | Something that doesn't work as expected |
| **Technical Debt** | Code that works but needs refactoring |
| **Feature Request** | New functionality to be added |
| **Improvement** | Enhancement to existing functionality |
| **Documentation** | Missing or incorrect documentation |
| **Security** | Vulnerability or security concern |

---

## 3. Severity Levels

| Level | Description | Response Time |
|-------|-------------|---------------|
| **Critical** | App crash, data loss, security breach | Immediate (fix within 24 hours) |
| **High** | Major feature broken, no workaround | Urgent (fix within 3 days) |
| **Medium** | Feature partially broken, workaround exists | Normal (fix within 1 week) |
| **Low** | Minor issue, cosmetic, edge case | Backlog (fix when convenient) |

---

## 4. Status Labels

| Status | Description |
|--------|-------------|
| **Open** | Issue reported, not yet started |
| **In Progress** | Currently being worked on |
| **In Review** | Fix submitted, awaiting review |
| **Resolved** | Fix merged, awaiting verification |
| **Closed** | Verified and deployed |
| **Won't Fix** | Decided not to fix (reason documented) |

---

## 5. Issue Log Template

When creating a new issue, use this format:

```markdown
### [BUG-XXX]: Short Description

**Category:** Bug / Tech Debt / Feature / Improvement / Docs / Security
**Severity:** Critical / High / Medium / Low
**Status:** Open / In Progress / In Review / Resolved / Closed
**Reported By:** Name
**Assigned To:** Name
**Date Reported:** YYYY-MM-DD
**Date Resolved:** YYYY-MM-DD
**Affected Version:** vX.X.X
**Affected Platforms:** Web / Android / iOS / All

**Description:**
What is the problem?

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error...

**Expected Behavior:**
What should happen?

**Actual Behavior:**
What actually happens?

**Screenshots/Logs:**
(Attach if applicable)

**Possible Solution:**
(If known)

**Related Issues:**
- #XXX
```

---

## 6. Active Issues

### BUG-001: Food search doesn't handle Hindi characters

**Category:** Bug
**Severity:** Medium
**Status:** Open
**Reported By:** Developer
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.1.0
**Affected Platforms:** All

**Description:**
Searching for food items using Hindi characters (e.g., "पोहा") returns no results even though the food exists in the database with regional aliases.

**Steps to Reproduce:**
1. Open food search
2. Type "पोहा" in search bar
3. Observe no results

**Expected Behavior:**
Should return "Poha" as a result

**Actual Behavior:**
Empty results with "No results found" message

**Possible Solution:**
- Add Unicode normalization to search query
- Use `to_tsvector('simple', ...)` instead of English config for GIN index
- Consider transliteration library for Hindi-to-English conversion

**Related Issues:** None

---

### BUG-002: Water log doesn't update total on dashboard immediately

**Category:** Bug
**Severity:** Low
**Status:** Open
**Reported By:** Developer
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.1.0
**Affected Platforms:** All

**Description:**
After logging water, the dashboard water widget doesn't update until the page is refreshed.

**Steps to Reproduce:**
1. Go to dashboard
2. Tap "+250ml" to log water
3. Observe water total doesn't change

**Expected Behavior:**
Water total should update immediately after logging

**Actual Behavior:**
Water total stays at previous value until page refresh

**Possible Solution:**
- Update local state after successful API call
- Use SWR or React Query for automatic refetching

**Related Issues:** None

---

### BUG-003: Razorpay webhook signature verification fails in development

**Category:** Bug
**Severity:** High
**Status:** Open
**Reported By:** Developer
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.1.0
**Affected Platforms:** All

**Description:**
Razorpay webhook signature verification fails when testing locally with Razorpay CLI or test webhooks.

**Steps to Reproduce:**
1. Start local development server
2. Send test webhook from Razorpay CLI
3. Observe signature verification failure

**Expected Behavior:**
Webhook should be verified and processed

**Actual Behavior:**
Returns 400 error: "Invalid signature"

**Possible Solution:**
- Ensure webhook secret is correctly loaded from env vars
- Check if raw request body is being parsed (should be raw buffer for HMAC)
- Use `req.body` as string, not parsed JSON

**Related Issues:** None

---

### TECH-001: Database queries lack proper indexing

**Category:** Technical Debt
**Severity:** Medium
**Status:** Open
**Reported By:** Developer
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.1.0
**Affected Platforms:** All

**Description:**
Some database queries will become slow as data grows. Need to add composite indexes for common query patterns.

**Queries needing indexes:**
- `meal_logs(user_id, date)` — already exists, verify
- `water_logs(user_id, DATE(logged_at))` — needs index
- `weight_logs(user_id, date)` — already exists, verify
- `workout_logs(user_id, completed_at)` — needs index

**Possible Solution:**
Add migration for missing indexes. Run `EXPLAIN ANALYZE` on slow queries to verify.

**Related Issues:** None

---

### TECH-002: No rate limiting on API routes

**Category:** Security
**Severity:** High
**Status:** Open
**Reported By:** Developer
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.1.0
**Affected Platforms:** All

**Description:**
API routes have no rate limiting, making them vulnerable to abuse and brute force attacks.

**Affected Routes:**
- `/api/auth/login` — vulnerable to brute force
- `/api/auth/signup` — vulnerable to spam account creation
- `/api/meals` — vulnerable to spam logging

**Possible Solution:**
- Implement rate limiting using Upstash Ratelimit or Vercel WAF
- Apply per-IP and per-user limits
- Return 429 status with Retry-After header

**Related Issues:** None

---

### FEAT-001: Custom food creation for Pro users

**Category:** Feature Request
**Severity:** Medium
**Status:** Open
**Reported By:** Product
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.2.0
**Affected Platforms:** All

**Description:**
Pro users should be able to create custom food items not in the bundled database.

**Requirements:**
- Form to enter food name, serving size, calories, protein, carbs, fat
- Custom foods are private to the user
- Custom foods appear in search alongside bundled foods
- Limit: 50 custom foods per user

**Possible Solution:**
- Add `is_custom` and `created_by` columns to `food_dictionary`
- Create API routes for CRUD operations
- Add UI for custom food creation

**Related Issues:** None

---

### FEAT-002: Weekly progress report for Pro users

**Category:** Feature Request
**Severity:** Medium
**Status:** Open
**Reported By:** Product
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.2.0
**Affected Platforms:** All

**Description:**
Pro users should receive a weekly progress report showing:
- Average daily calories
- Total workouts completed
- Weight change
- Streak status
- Recommendations for next week

**Possible Solution:**
- Create `/api/reports/weekly` endpoint
- Generate report data from database queries
- Display as a dedicated screen in the app
- Optionally send via email or push notification

**Related Issues:** None

---

### DOC-003: API documentation missing request/response examples

**Category:** Documentation
**Severity:** Low
**Status:** Open
**Reported By:** Developer
**Assigned To:** Unassigned
**Date Reported:** 2026-06-26
**Date Resolved:** —
**Affected Version:** v0.1.0
**Affected Platforms:** N/A

**Description:**
The API specification has endpoint descriptions but lacks concrete request/response examples for all endpoints.

**Possible Solution:**
- Add example request body and response for each endpoint
- Include error response examples
- Consider using OpenAPI/Swagger spec

**Related Issues:** None

---

## 7. Resolved Issues

### BUG-101: User session not persisting across page reloads

**Category:** Bug
**Severity:** High
**Status:** Closed
**Reported By:** Developer
**Assigned To:** Developer
**Date Reported:** 2026-06-20
**Date Resolved:** 2026-06-21
**Affected Version:** v0.0.1
**Affected Platforms:** Web

**Description:**
User session was lost on page reload, requiring re-login.

**Root Cause:**
JWT token was stored in localStorage, but Supabase client wasn't rehydrating session on mount.

**Fix:**
- Changed to httpOnly cookies for refresh token
- Added session initialization in `_app.tsx`
- Session now persists across reloads

**Related Issues:** None

---

## 8. Won't Fix

### WONTFIX-001: Support for food images in database

**Category:** Feature Request
**Severity:** Low
**Status:** Won't Fix
**Reported By:** Product
**Date Reported:** 2026-06-26
**Date Resolved:** 2026-06-26

**Reason:**
Storing food images would significantly increase app size and hosting costs. Users can already identify foods by name. If visual identification is needed, this will be addressed via the AI plate scanner in V2.

---

## 9. Issue Statistics

| Status | Count |
|--------|-------|
| Open | 7 |
| In Progress | 0 |
| In Review | 0 |
| Resolved | 0 |
| Closed | 1 |
| Won't Fix | 1 |
| **Total** | **9** |

### By Severity

| Severity | Count |
|----------|-------|
| Critical | 0 |
| High | 2 |
| Medium | 4 |
| Low | 3 |

### By Category

| Category | Count |
|----------|-------|
| Bug | 3 |
| Technical Debt | 1 |
| Feature Request | 2 |
| Documentation | 1 |
| Security | 1 |
| Improvement | 0 |

---

*End of Bug/Issue Log*
