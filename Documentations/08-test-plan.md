# Test Plan / Test Cases — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Test Strategy Overview

### 1.1 Testing Levels

| Level | Scope | Tools | Responsibility |
|-------|-------|-------|----------------|
| **Unit** | Individual functions, utilities | Jest, React Testing Library | Developer |
| **Integration** | API routes, database queries | Jest, Supabase Test DB | Developer |
| **E2E** | Full user flows | Playwright | Developer / QA |
| **Manual** | UI/UX, edge cases | Test checklist | Developer / QA |

### 1.2 Test Environment

- **Local development:** Local Supabase instance or dev project
- **Staging:** Vercel preview deployment with staging Supabase project
- **Production:** Production Supabase project (read-only tests)

### 1.3 Test Data

All tests use isolated test data. Each test run:
1. Creates fresh test users
2. Seeds required data
3. Runs tests
4. Cleans up all data

---

## 2. Unit Tests

### 2.1 Utility Functions

#### `calculateCalorieTarget()`

| Test ID | Description | Input | Expected Output |
|---------|-------------|-------|-----------------|
| TC-U-001 | Calculate for sedentary male | 70kg, 175cm, 25yr, male, sedentary, stay_healthy | ~2000 kcal |
| TC-U-002 | Calculate for active female | 60kg, 160cm, 30yr, female, active, lose_fat | ~1700 kcal |
| TC-U-003 | Calculate for muscle gain | 80kg, 180cm, 22yr, male, moderate, build_muscle | ~2800 kcal |
| TC-U-004 | Edge case: minimum age | 70kg, 175cm, 18yr, male, moderate, stay_healthy | Valid result |
| TC-U-005 | Edge case: maximum age | 70kg, 175cm, 80yr, male, moderate, stay_healthy | Valid result |
| TC-U-006 | Invalid: weight too low | 20kg, 175cm, 25yr, male, moderate, stay_healthy | Error/throw |
| TC-U-007 | Invalid: weight too high | 400kg, 175cm, 25yr, male, moderate, stay_healthy | Error/throw |

#### `calculateWaterTarget()`

| Test ID | Description | Input | Expected Output |
|---------|-------------|-------|-----------------|
| TC-U-010 | Calculate for 70kg sedentary | 70kg, sedentary | 2450ml |
| TC-U-011 | Calculate for 70kg very active | 70kg, very_active | 3150ml |
| TC-U-012 | Calculate for 50kg light | 50kg, light | 1950ml |
| TC-U-013 | Edge case: minimum weight | 30kg, sedentary | 1050ml |

#### `formatDate()`

| Test ID | Description | Input | Expected Output |
|---------|-------------|-------|-----------------|
| TC-U-020 | Format ISO to display | "2026-06-26T10:30:00Z" | "Jun 26, 2026" |
| TC-U-021 | Format for API | "2026-06-26" | "2026-06-26" |
| TC-U-022 | Invalid date | "not-a-date" | Error/throw |

#### `validateEmail()`

| Test ID | Description | Input | Expected Output |
|---------|-------------|-------|-----------------|
| TC-U-030 | Valid email | "user@example.com" | true |
| TC-U-031 | Invalid: no @ | "userexample.com" | false |
| TC-U-032 | Invalid: no domain | "user@" | false |
| TC-U-033 | Invalid: spaces | "user @example.com" | false |

### 2.2 Feature Flag System

| Test ID | Description | Input | Expected Output |
|---------|-------------|-------|-----------------|
| TC-U-040 | Free user: macroBreakdown | FREE, macroBreakdown | false |
| TC-U-041 | Pro user: macroBreakdown | PRO, macroBreakdown | true |
| TC-U-042 | Free user: personalizedWorkouts | FREE, personalizedWorkouts | false |
| TC-U-043 | Pro user: personalizedWorkouts | PRO, personalizedWorkouts | true |
| TC-U-044 | Both: aiPlateScanner | FREE/PRO, aiPlateScanner | false |

### 2.3 Macro Calculations

| Test ID | Description | Input | Expected Output |
|---------|-------------|-------|-----------------|
| TC-U-050 | Sum protein from items | [{protein: 10}, {protein: 15}] | 25 |
| TC-U-051 | Sum calories from items | [{calories: 200}, {calories: 300}] | 500 |
| TC-U-052 | Empty items array | [] | 0 |
| TC-U-053 | Round to 1 decimal | [{protein: 10.15}, {protein: 10.15}] | 20.3 |

---

## 3. Integration Tests

### 3.1 Authentication

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-001 | Sign up with valid credentials | POST /auth/signup with valid email + password | 201, user created, session returned |
| TC-I-002 | Sign up with existing email | POST /auth/signup with existing email | 409 conflict |
| TC-I-003 | Sign up with invalid email | POST /auth/signup with "notanemail" | 400 validation error |
| TC-I-004 | Sign up with short password | POST /auth/signup with "short" | 422 validation error |
| TC-I-005 | Sign in with correct credentials | POST /auth/signin with correct details | 200, session returned |
| TC-I-006 | Sign in with wrong password | POST /auth/signin with wrong password | 401 unauthorized |
| TC-I-007 | Sign out | POST /auth/signout with valid token | 200, session invalidated |
| TC-I-008 | Access protected route without token | GET /user/profile without auth | 401 unauthorized |
| TC-I-009 | Access protected route with invalid token | GET /user/profile with fake token | 401 unauthorized |
| TC-I-010 | Password reset request | POST /auth/forgot-password | 200 (always) |

### 3.2 User Profile

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-011 | Create profile | POST /user/profile with valid data | 201, profile created |
| TC-I-012 | Get own profile | GET /user/profile | 200, profile data |
| TC-I-013 | Update profile | PATCH /user/profile with changes | 200, updated data |
| TC-I-014 | Create duplicate profile | POST /user/profile for same user | 409 conflict |
| TC-I-015 | Invalid: age too low | POST with age=17 | 400 validation error |
| TC-I-016 | Invalid: weight too high | POST with weight=400 | 400 validation error |

### 3.3 Food & Meals

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-020 | Search food | GET /foods/search?q=poha | 200, matching results |
| TC-I-021 | Search with no results | GET /foods/search?q=xyz123 | 200, empty array |
| TC-I-022 | Get food by ID | GET /foods/:id | 200, food details |
| TC-I-023 | Get non-existent food | GET /foods/fake-id | 404 not found |
| TC-I-024 | Log a meal | POST /meals with items | 201, meal created with totals |
| TC-I-025 | Get meals for date | GET /meals?date=2026-06-26 | 200, meals array |
| TC-I-026 | Delete a meal | DELETE /meals/:id | 200, meal deleted |
| TC-I-027 | Log meal for another user | POST with different user_id | 403 forbidden |
| TC-I-028 | Get recent foods | GET /meals/recent | 200, recent items |
| TC-I-029 | Invalid: empty items | POST /meals with empty items | 400 validation error |
| TC-I-030 | Invalid: negative quantity | POST with quantity=-1 | 400 validation error |

### 3.4 Workouts

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-040 | Get workout plan (Free) | GET /workouts/plan as Free user | 200, static plan |
| TC-I-041 | Get workout plan (Pro) | GET /workouts/plan as Pro user | 200, personalized plan |
| TC-I-042 | Complete workout | POST /workouts/:id/complete | 200, marked complete |
| TC-I-043 | Get exercises | GET /workouts/exercises | 200, exercise list |
| TC-I-044 | Filter exercises by muscle | GET /workouts/exercises?muscle_group=chest | 200, filtered list |
| TC-I-045 | Weekly check-in (Pro) | POST /workouts/checkin | 200, recorded |
| TC-I-046 | Weekly check-in (Free) | POST /workouts/checkin as Free | 403 forbidden |

### 3.5 Water

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-050 | Log water | POST /water with amount_ml=250 | 201, total updated |
| TC-I-051 | Get water for date | GET /water?date=2026-06-26 | 200, logs and total |
| TC-I-052 | Get water target (Free) | GET /water/target as Free | 200, 2000ml fixed |
| TC-I-053 | Get water target (Pro) | GET /water/target as Pro | 200, calculated value |
| TC-I-054 | Invalid: zero amount | POST with amount_ml=0 | 400 validation error |
| TC-I-055 | Invalid: too large | POST with amount_ml=10000 | 400 validation error |

### 3.6 Weight

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-060 | Log weight | POST /weight with weight_kg=70 | 201, weight logged |
| TC-I-061 | Get weight logs | GET /weight | 200, logs array |
| TC-I-062 | Update weight for same day | POST /weight for same date | 409 conflict or update |
| TC-I-063 | Invalid: weight too low | POST with weight_kg=20 | 400 validation error |
| TC-I-064 | Invalid: weight too high | POST with weight_kg=400 | 400 validation error |

### 3.7 Subscription

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-I-070 | Get subscription (Free) | GET /subscription/status as Free | 200, tier=FREE |
| TC-I-071 | Get subscription (Pro) | GET /subscription/status as Pro | 200, tier=PRO |
| TC-I-072 | Create checkout | POST /subscription/checkout | 200, Razorpay order |
| TC-I-073 | Verify payment | POST /subscription/verify | 200, subscription active |
| TC-I-074 | Invalid: bad signature | POST with wrong signature | 400 error |
| TC-I-075 | Cancel subscription | POST /subscription/cancel | 200, cancelled |
| TC-I-076 | Access Pro feature as Free | GET /meals/macro as Free | 403 forbidden |
| TC-I-077 | Access Pro feature as Pro | GET /meals/macro as Pro | 200, data returned |

---

## 4. End-to-End Tests (Playwright)

### 4.1 Authentication Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-001 | Complete sign up flow | Visit /signup → fill form → submit | Redirected to onboarding |
| TC-E-002 | Complete sign in flow | Visit /login → fill form → submit | Redirected to dashboard |
| TC-E-003 | Sign out flow | Click sign out | Redirected to welcome |
| TC-E-004 | Protected route redirect | Visit /dashboard without login | Redirected to /login |

### 4.2 Onboarding Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-010 | Complete onboarding | Fill all 4 steps → continue | Redirected to dashboard |
| TC-E-011 | Partial onboarding | Fill 2 steps → close app | Resumes from step 3 on return |
| TC-E-012 | Skip onboarding | Click skip | Dashboard with "Complete profile" banner |

### 4.3 Food Logging Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-020 | Log a meal | Dashboard → Log Meal → search → select → add | Meal appears in recent |
| TC-E-021 | Search for food | Type "poha" in search | Poha appears in results |
| TC-E-022 | Add multiple items | Add 3 items to breakfast | All 3 shown in meal summary |
| TC-E-023 | View calorie update | Log meal → return to dashboard | Calorie ring updated |
| TC-E-024 | Free: no macro view | Log meal as Free user | Only calories shown, no P/C/F |
| TC-E-025: Pro: macro view | Log meal as Pro user | Calories + P/C/F shown |

### 4.4 Water Tracking Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-030 | Log water | Tap +250ml button | Water total increases |
| TC-E-031 | Reach daily target | Log until target reached | Success message shown |
| TC-E-032: Free: fixed target | View water as Free | Target shows 2000ml |
| TC-E-033: Pro: smart target | View water as Pro | Target shows calculated value |

### 4.5 Workout Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-040 | View today's workout | Dashboard → tap workout card | Workout detail shown |
| TC-E-041 | Complete workout | Tap "Complete" | Marked complete, streak updated |
| TC-E-042: Free: static plan | View plan as Free | Same 4-week plan always |
| TC-E-043: Pro: adaptive plan | Complete check-in → next week | Plan adjusted based on feedback |

### 4.6 Conversion Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-050 | See paywall trigger | Log 3rd meal | Paywall banner appears |
| TC-E-051 | View paywall | Tap "Upgrade" | Paywall screen with Pro features |
| TC-E-052 | Start checkout | Tap "Start trial" | Razorpay checkout opens |
| TC-E-053 | Complete payment | Complete payment flow | Pro features unlocked |
| TC-E-054 | Cancel subscription | Settings → Cancel | Access until period end |

### 4.7 Settings Flow

| Test ID | Description | Steps | Expected Result |
|---------|-------------|-------|-----------------|
| TC-E-060 | Update profile | Settings → Edit → Save | Profile updated |
| TC-E-061 | Toggle notifications | Toggle notification switches | Preferences saved |
| TC-E-062: Pro: export data | Settings → Export | CSV file downloaded |
| TC-E-063: Free: no export | Settings as Free | Export option not visible |

---

## 5. Manual Test Checklist

### 5.1 UI/UX Testing

| Test ID | Description | Expected Result |
|---------|-------------|-----------------|
| TC-M-001 | All screens load without horizontal scroll | No horizontal scroll on any screen |
| TC-M-002 | Touch targets are at least 44x44px | All buttons/taps are easy to hit |
| TC-M-003 | Loading states show for all async operations | Skeleton/spinner shown |
| TC-M-004 | Error states are user-friendly | Clear error messages, not technical |
| TC-M-005 | Empty states have helpful guidance | "No meals logged yet → Log your first meal" |
| TC-M-006 | Dark mode works across all screens | All screens render correctly in dark mode |
| TC-M-007 | Fonts are readable (not too small) | Body text >= 14px |
| TC-M-008 | Colors have sufficient contrast | Text is readable on all backgrounds |
| TC-M-009 | Animations are smooth (not janky) | 60fps animations |
| TC-M-010 | Back button works on all screens | Navigation is predictable |

### 5.2 Cross-Platform Testing

| Test ID | Description | Expected Result |
|---------|-------------|-----------------|
| TC-M-011 | Works on Chrome (web) | Full functionality |
| TC-M-012 | Works on Safari (web) | Full functionality |
| TC-M-013 | Works on Android (native) | Full functionality |
| TC-M-014 | Works on iOS (native) | Full functionality |
| TC-M-015 | Data syncs across devices | Log on web → see on mobile |
| TC-M-016 | Responsive: 320px width | No overflow, usable |
| TC-M-017 | Responsive: 768px width (tablet) | Layout adapts correctly |
| TC-M-018 | Responsive: 1920px width (desktop) | Layout adapts correctly |

### 5.3 Edge Cases

| Test ID | Description | Expected Result |
|---------|-------------|-----------------|
| TC-M-020 | No internet connection | Graceful offline message |
| TC-M-021 | Very slow internet (3G) | Loading states, timeout handling |
| TC-M-022 | Rapid button clicks | No double submissions |
| TC-M-023 | Very long food search query | Handles gracefully |
| TC-M-024 | Special characters in search | No crashes |
| TC-M-025 | App backgrounded during action | Action completes on return |
| TC-M-026 | Device timezone change | Dates handled correctly |
| TC-M-027 | Midnight crossover | Daily totals reset correctly |

---

## 6. Performance Tests

| Test ID | Description | Target |
|---------|-------------|--------|
| TC-P-001 | First contentful paint | < 1.5s |
| TC-P-002 | Time to interactive | < 3s |
| TC-P-003 | Food search response | < 200ms |
| TC-P-004 | Meal log submission | < 500ms |
| TC-P-005 | Dashboard load | < 1s |
| TC-P-006 | API response time (p95) | < 500ms |
| TC-P-007 | Database query time (p95) | < 100ms |
| TC-P-008 | App bundle size | < 5MB |
| TC-P-009 | Image optimization | < 1MB per image |

---

## 7. Security Tests

| Test ID | Description | Expected Result |
|---------|-------------|-----------------|
| TC-S-001 | SQL injection attempt | Sanitized, no error |
| TC-S-002 | XSS attempt in search | Sanitized, no script execution |
| TC-S-003 | Access another user's data | 403 forbidden |
| TC-S-004 | Token expiration | Redirected to login |
| TC-S-005 | Rate limiting | 429 after limit exceeded |
| TC-S-006 | Password hashing | Passwords not stored in plain text |
| TC-S-007 | HTTPS enforcement | HTTP requests redirected |
| TC-S-008 | Sensitive data in logs | No passwords/tokens in logs |

---

## 8. Test Execution Schedule

| Phase | When | Scope |
|-------|------|-------|
| **Unit tests** | Every commit | All utility functions |
| **Integration tests** | Every PR | All API routes |
| **E2E tests** | Before merge to main | Critical user flows |
| **Manual testing** | Before release | Full checklist |
| **Performance tests** | Before release | All performance targets |
| **Security tests** | Monthly | All security tests |

---

## 9. Test Tools

| Tool | Purpose |
|------|---------|
| Jest | Unit and integration testing |
| React Testing Library | Component testing |
| Playwright | E2E testing |
| Supabase Test DB | Database testing |
| Lighthouse | Performance auditing |
| OWASP ZAP | Security scanning |
| Postman | API manual testing |

---

*End of Test Plan*
