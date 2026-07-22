# App Flow / User Journeys — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Overview

This document maps every user journey through the application — from first launch to daily usage to conversion. Each flow is described as a step-by-step path with decision points, screen transitions, and edge cases.

---

## 2. Authentication Flow

### 2.1 New User Registration

```
[App Launch]
    │
    ▼
[Welcome Screen]
    │
    ├── "Get Started" → [Sign Up Screen]
    │                        │
    │                        ├── Enter email + password
    │                        ├── [Validation: email format, password min 8 chars]
    │                        ├── "Create Account"
    │                        │       │
    │                        │       ├── Success → [Onboarding Quiz]
    │                        │       └── Failure → [Error message, stay on screen]
    │                        │
    │                        └── "Already have an account?" → [Sign In Screen]
    │
    └── "Sign In" → [Sign In Screen]
                           │
                           ├── Enter email + password
                           ├── "Sign In"
                           │       │
                           │       ├── Success → [Dashboard]
                           │       └── Failure → [Error message, stay on screen]
                           │
                           └── "Forgot password?" → [Password Reset Flow]
```

### 2.2 Returning User (Active Session)

```
[App Launch]
    │
    ▼
[Splash Screen] → Check for valid JWT token
    │
    ├── Valid token → [Dashboard]
    │
    └── No valid token → [Welcome Screen]
```

### 2.3 Password Reset

```
[Sign In Screen]
    │
    └── "Forgot password?" → [Password Reset Screen]
                                  │
                                  ├── Enter registered email
                                  ├── "Send Reset Link"
                                  │       │
                                  │       ├── Success → [Check email prompt]
                                  │       └── Failure → [Error: email not found]
                                  │
                                  └── "Back to Sign In" → [Sign In Screen]
```

---

## 3. Onboarding Quiz Flow

**Trigger:** First-time registration (no profile completed)
**Goal:** Collect data to calculate BMR, TDEE, calorie target, and macro targets

```
[Onboarding Step 1: Basic Info]
    │
    ├── Age (18-80) → Slider or number input
    ├── Gender → Male / Female / Other
    ├── Current weight (kg) → Number input
    ├── Height (cm) → Number input
    │
    └── "Next" → [Onboarding Step 2]

[Onboarding Step 2: Goals]
    │
    ├── Primary goal → Lose fat / Build muscle / Stay healthy
    ├── Activity level → Sedentary / Light / Moderate / Active / Very active
    ├── Dietary preference → Veg / Non-veg / Vegan / Eggetarian
    │
    └── "Next" → [Onboarding Step 3]

[Onboarding Step 3: Fitness Level]
    │
    ├── Experience level → Beginner / Intermediate / Advanced
    ├── Days per week available → 1-7
    ├── Time per session → 15 min / 30 min / 45 min / 60 min
    ├── Equipment access → None / Dumbbells / Full gym
    │
    └── "Next" → [Onboarding Step 4]

[Onboarding Step 4: Preview]
    │
    ├── Display calculated stats:
    │   ├── Daily calorie target: X kcal
    │   ├── Recommended protein: X g
    │   ├── Recommended workout: X days/week
    │
    ├── [FREE USER] → "Your personalized plan is ready! See it in Pro"
    └── [PRO USER] → "Start your plan"
    │
    └── "Continue" → [Dashboard]
```

**Edge cases:**
- User closes app mid-onboarding → Save progress, resume from last completed step on next launch
- User skips onboarding → Allow, but show "Complete your profile" banner on dashboard

---

## 4. Daily Usage Flows

### 4.1 Food Logging Flow

```
[Dashboard]
    │
    └── Tap "Log Meal" → [Meal Type Selection]
                               │
                               ├── Breakfast / Lunch / Dinner / Snack
                               │
                               └── Select → [Food Search Screen]
                                                  │
                                                  ├── Search bar → type "poha"
                                                  │       │
                                                  │       └── Results list → Tap item
                                                  │               │
                                                  │               └── [Serving Size Selection]
                                                  │                       │
                                                  │                       ├── Unit: Plate / Cup / Bowl / 100g
                                                  │                       ├── Quantity: 1-10
                                                  │                       └── "Add to [Meal Type]"
                                                  │                               │
                                                  │                               ├── Success → [Meal Summary]
                                                  │                               │       │
                                                  │                               │       ├── "Add another item" → [Food Search]
                                                  │                               │       └── "Done" → [Dashboard with updated calories]
                                                  │                               │
                                                  │                               └── [FREE] Show: "250 kcal logged"
                                                  │                               └── [PRO] Show: "250 kcal | 8P 35C 6F"
                                                  │
                                                  └── "Recent" → Show last 10 logged foods
```

**Free tier behavior:**
- Unlimited items per meal
- Only calories shown (no P/C/F breakdown)
- No macro targets displayed

**Pro tier behavior:**
- Unlimited items per meal
- Full macro breakdown per item and total
- Macro target progress bar (e.g., "Protein: 45/120g")

### 4.2 Water Tracking Flow

```
[Dashboard]
    │
    └── Water widget → Tap "+250ml"
            │
            ├── Success → Water total increments
            │       │
            │       └── If daily target reached → "Great! You've hit your water goal"
            │
            └── [FREE] Target: Fixed 2L/day
            └── [PRO] Target: Calculated from weight (35ml/kg) + activity bonus
```

### 4.3 Workout Flow

```
[Dashboard]
    │
    └── Tap "Today's Workout" → [Workout Screen]
                                     │
                                     ├── [FREE] Static 4-week program
                                     │       │
                                     │       ├── Day 1-28 mapped to exercises
                                     │       ├── Each exercise: name, sets, reps, rest
                                     │       └── "Complete" button → Mark as done
                                     │
                                     └── [PRO] Personalized adaptive plan
                                             │
                                             ├── Generated based on onboarding + check-ins
                                             ├── Each exercise: name, sets, reps, rest, difficulty
                                             ├── "Complete" button → Mark as done
                                             └── End of week → "How was this week?" check-in
```

### 4.4 Weight Logging Flow

```
[Dashboard]
    │
    └── Tap "Log Weight" → [Weight Log Screen]
                                 │
                                 ├── Number input (kg)
                                 ├── "Save"
                                 │       │
                                 │       ├── Success → [Dashboard with updated weight]
                                 │       └── [PRO] → Show mini chart of last 7 days
                                 │
                                 └── [PRO] Tap "View Progress" → Full weight chart (30/60/90 days)
```

---

## 5. Conversion Funnel (Free → Pro)

### 5.1 Trigger Points

| # | Trigger | Location | Message |
|---|---------|----------|---------|
| 1 | After onboarding | Preview screen | "Your personalized plan is ready — upgrade to Pro to see it" |
| 2 | Food log (3rd meal of day) | Meal summary | "See your protein, carbs, and fat — upgrade to Pro" |
| 3 | Dashboard (Day 7) | Banner | "Your weekly progress report is ready — Pro" |
| 4 | Workout screen | Plan preview | "Your plan adapts weekly in Pro — see a preview" |
| 5 | Water screen | Target display | "Smart hydration target based on your body — Pro" |
| 6 | Streak milestone (7 days) | Celebration modal | "You're consistent! Unlock deeper insights with Pro" |

### 5.2 Conversion Flow

```
[User sees Pro trigger]
    │
    └── Tap "Upgrade" → [Paywall Screen]
                             │
                             ├── Value proposition: "What you unlock"
                             │   ├── Macro breakdown
                             │   ├── Personalized plans
                             │   ├── Progress charts
                             │   ├── Weekly check-ins
                             │   └── Smart water target
                             │
                             ├── Pricing:
                             │   ├── ₹199/month
                             │   └── ₹1,499/year (Save 37%)
                             │
                             ├── "Start 7-day free trial" → [Razorpay Checkout]
                             │       │
                             │       ├── Success → [Welcome to Pro screen]
                             │       └── Failure → [Error: try again]
                             │
                             └── "Maybe later" → [Return to previous screen]
```

### 5.3 Free Trial Flow

```
[Free Trial Start]
    │
    ├── User gets 7 full Pro days
    ├── Day 5: "Your trial ends in 2 days — continue Pro?"
    ├── Day 7: "Last day of trial"
    ├── Day 8 (if not converted):
    │       │
    │       ├── Downgrade to Free
    │       ├── Show what they lost: "Your personalized plan is now locked"
    │       └── "Reactivate Pro" button remains accessible
    │
    └── [If converted] → Continue as Pro, charged from Day 8
```

---

## 6. Dashboard Flow (Home Screen)

```
[Dashboard]
    │
    ├── Header: User name, profile avatar
    │
    ├── Calorie Ring (center):
    │   ├── Filled portion: calories consumed / target
    │   ├── Tap → [Detailed calorie breakdown]
    │   └── [PRO] Shows macro split ring too
    │
    ├── Quick Log buttons:
    │   ├── "Log Meal" → [Meal Type Selection]
    │   ├── "Log Water" → [Water increment]
    │   └── "Log Weight" → [Weight input]
    │
    ├── Today's Workout card:
    │   ├── [FREE] "Day X: [Workout name]"
    │   ├── [PRO] "Today: [Personalized workout]"
    │   └── Tap → [Workout detail screen]
    │
    ├── Streak counter:
    │   ├── "🔥 X day streak"
    │   └── Tap → [Streak history]
    │
    ├── Recent meals:
    │   ├── Last 3 logged items
    │   └── Tap "See all" → [Meal history]
    │
    └── [PRO] Weekly summary:
        ├── Calories this week
        ├── Workouts completed
        └── Weight change
```

---

## 7. Settings & Profile Flow

```
[Dashboard]
    │
    └── Tap "Profile" tab → [Profile Screen]
                                  │
                                  ├── Edit profile:
                                  │   ├── Update weight/height/age
                                  │   ├── Change goal
                                  │   └── Change dietary preference
                                  │
                                  ├── Subscription:
                                  │   ├── [FREE] "Upgrade to Pro" → [Paywall]
                                  │   └── [PRO] "Manage subscription" → [Razorpay portal]
                                  │
                                  ├── Notifications:
                                  │   ├── Toggle meal reminders
                                  │   ├── Toggle water reminders
                                  │   ├── Toggle workout reminders
                                  │   └── Set reminder times
                                  │
                                  ├── [PRO] Data export:
                                  │   ├── Export meals (CSV)
                                  │   ├── Export workouts (CSV)
                                  │   └── Export weight (CSV)
                                  │
                                  ├── About:
                                  │   ├── App version
                                  │   ├── Privacy policy
                                  │   ├── Terms of service
                                  │   └── Contact support
                                  │
                                  └── Sign out → [Welcome Screen]
```

---

## 8. Error & Edge Case Flows

### 8.1 No Internet

```
[User action requiring network]
    │
    ├── No connection detected
    │
    ├── [Offline-capable actions] → Work normally
    │   ├── Food logging (DB is local cache)
    │   ├── Water logging
    │   ├── Weight logging
    │   └── Workout viewing
    │
    └── [Online-required actions] → Show offline message
        ├── Sync when online
        ├── Payment/upgrade
        └── Account creation
```

### 8.2 Search Returns No Results

```
[Food Search: "xyz123"]
    │
    └── No results found
            │
            ├── "We couldn't find 'xyz123'"
            ├── Suggestion: "Try a different spelling"
            ├── [PRO] "Add custom food" → [Custom food creation]
            └── [FREE] "Suggest this food" → [Email to support]
```

### 8.3 Subscription Payment Failure

```
[Payment failed]
    │
    ├── Show: "Payment failed. Please try again."
    ├── Options:
    │   ├── Retry payment
    │   └── Change payment method
    │
    ├── Grace period: 3 days (Pro features remain active)
    │
    └── After grace period → Downgrade to Free with reactivation option
```

---

*End of App Flow / User Journeys*
