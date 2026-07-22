# API Specification — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active
**Base URL:** `https://physiq-ai.vercel.app/api`

---

## 1. Authentication

All authenticated endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <supabase_jwt_token>
```

### 1.1 POST /auth/signup

Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  },
  "session": {
    "access_token": "jwt_token",
    "refresh_token": "refresh_token"
  }
}
```

**Errors:**
- `400` — Invalid email format
- `409` — Email already registered
- `422` — Password too short (min 8 characters)

### 1.2 POST /auth/signin

Sign in with existing account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  },
  "session": {
    "access_token": "jwt_token",
    "refresh_token": "refresh_token"
  }
}
```

**Errors:**
- `401` — Invalid credentials
- `429` — Too many attempts (rate limited)

### 1.3 POST /auth/signout

Sign out and invalidate session.

**Request:** No body required

**Response (200):**
```json
{
  "message": "Signed out successfully"
}
```

### 1.4 POST /auth/forgot-password

Request password reset email.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (200):**
```json
{
  "message": "Password reset email sent"
}
```

**Note:** Always returns 200 to prevent email enumeration.

### 1.5 POST /auth/refresh

Refresh an expired access token.

**Request:**
```json
{
  "refresh_token": "refresh_token"
}
```

**Response (200):**
```json
{
  "session": {
    "access_token": "new_jwt_token",
    "refresh_token": "new_refresh_token"
  }
}
```

---

## 2. User Profile

### 2.1 GET /user/profile

Get current user's profile.

**Response (200):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "tier": "FREE",
  "onboarding_completed": true,
  "created_at": "2026-06-26T10:00:00Z",
  "profile": {
    "name": "Rahul",
    "age": 24,
    "gender": "male",
    "weight": 70,
    "height": 175,
    "goal": "build_muscle",
    "activity_level": "moderate",
    "dietary_preference": "non_veg",
    "fitness_level": "beginner",
    "workout_days_per_week": 4,
    "workout_duration": 45,
    "equipment_access": "full_gym",
    "calorie_target": 2200,
    "current_weight": 70
  }
}
```

### 2.2 PATCH /user/profile

Update user profile.

**Request:**
```json
{
  "name": "Rahul",
  "age": 25,
  "weight": 71,
  "goal": "build_muscle"
}
```

**Response (200):** Updated profile object

### 2.3 GET /user/stats

Get user's current stats (calories, water, streak).

**Response (200):**
```json
{
  "today": {
    "calories_consumed": 1450,
    "calorie_target": 2200,
    "water_ml": 1500,
    "water_target_ml": 2450,
    "meals_logged": 3,
    "workout_completed": false
  },
  "streak": {
    "current": 7,
    "longest": 14,
    "last_activity": "2026-06-26"
  }
}
```

---

## 3. Food & Meals

### 3.1 GET /foods/search

Search the food dictionary.

**Query Parameters:**
- `q` — Search query (e.g., "poha")
- `limit` — Max results (default: 20, max: 50)
- `offset` — Pagination offset

**Response (200):**
```json
{
  "results": [
    {
      "id": "food_001",
      "english_name": "Poha",
      "regional_aliases": ["पोहा", "Aval upma", "Atukula upma"],
      "base_serving_unit": "plate",
      "serving_size_g": 150,
      "calories": 270,
      "protein": 4.5,
      "carbs": 45,
      "fat": 8,
      "fiber": 2
    }
  ],
  "total": 15,
  "limit": 20,
  "offset": 0
}
```

### 3.2 GET /foods/:id

Get detailed food item.

**Response (200):**
```json
{
  "id": "food_001",
  "english_name": "Poha",
  "regional_aliases": ["पोहा", "Aval upma"],
  "base_serving_unit": "plate",
  "serving_size_g": 150,
  "calories": 270,
  "protein": 4.5,
  "carbs": 45,
  "fat": 8,
  "fiber": 2,
  "serving_options": [
    { "unit": "small_plate", "size_g": 100, "multiplier": 0.67 },
    { "unit": "plate", "size_g": 150, "multiplier": 1 },
    { "unit": "large_plate", "size_g": 200, "multiplier": 1.33 },
    { "unit": "100g", "size_g": 100, "multiplier": 0.67 }
  ]
}
```

### 3.3 POST /meals

Log a meal.

**Request:**
```json
{
  "date": "2026-06-26",
  "meal_type": "breakfast",
  "items": [
    {
      "food_id": "food_001",
      "serving_unit": "plate",
      "quantity": 1
    },
    {
      "food_id": "food_045",
      "serving_unit": "cup",
      "quantity": 1
    }
  ]
}
```

**Response (201):**
```json
{
  "id": "meal_log_uuid",
  "date": "2026-06-26",
  "meal_type": "breakfast",
  "items": [
    {
      "food_id": "food_001",
      "name": "Poha",
      "serving_unit": "plate",
      "quantity": 1,
      "calories": 270,
      "protein": 4.5,
      "carbs": 45,
      "fat": 8
    }
  ],
  "totals": {
    "calories": 420,
    "protein": 12.5,
    "carbs": 65,
    "fat": 14
  }
}
```

### 3.4 GET /meals

Get meal logs for a date range.

**Query Parameters:**
- `date` — Specific date (YYYY-MM-DD)
- `from` — Start date (for range)
- `to` — End date (for range)
- `meal_type` — Filter by meal type
- `limit` — Max results

**Response (200):**
```json
{
  "meals": [
    {
      "id": "meal_log_uuid",
      "date": "2026-06-26",
      "meal_type": "breakfast",
      "items": [...],
      "totals": {
        "calories": 420,
        "protein": 12.5,
        "carbs": 65,
        "fat": 14
      }
    }
  ],
  "summary": {
    "total_calories": 1450,
    "total_protein": 45,
    "total_carbs": 180,
    "total_fat": 52
  }
}
```

### 3.5 DELETE /meals/:id

Delete a meal log.

**Response (200):**
```json
{
  "message": "Meal deleted"
}
```

### 3.6 GET /meals/recent

Get recently logged foods (for quick re-logging).

**Response (200):**
```json
{
  "foods": [
    {
      "id": "food_001",
      "name": "Poha",
      "last_logged": "2026-06-26T08:30:00Z",
      "last_serving": {
        "unit": "plate",
        "quantity": 1
      }
    }
  ]
}
```

---

## 4. Workouts

### 4.1 GET /workouts/plan

Get user's current workout plan.

**Response (200) — Free tier:**
```json
{
  "plan_type": "static",
  "plan_id": "beginner_bodyweight",
  "week": 1,
  "days": [
    {
      "day_number": 1,
      "name": "Full Body A",
      "completed": false,
      "exercises": [
        {
          "id": "ex_001",
          "name": "Push-ups",
          "sets": 3,
          "reps": "10-12",
          "rest_seconds": 60,
          "difficulty": "beginner",
          "equipment": "none",
          "muscle_groups": ["chest", "triceps", "shoulders"]
        }
      ]
    }
  ]
}
```

**Response (200) — Pro tier:**
```json
{
  "plan_type": "personalized",
  "plan_id": "plan_uuid",
  "week": 3,
  "adapted": true,
  "adaptation_reason": "User reported 'too easy' last week",
  "days": [
    {
      "day_number": 1,
      "name": "Upper Body Strength",
      "completed": false,
      "exercises": [
        {
          "id": "ex_015",
          "name": "Dumbbell Bench Press",
          "sets": 4,
          "reps": "8-10",
          "rest_seconds": 90,
          "difficulty": "intermediate",
          "equipment": "dumbbells",
          "muscle_groups": ["chest", "triceps"]
        }
      ]
    }
  ]
}
```

### 4.2 POST /workouts/:workoutId/complete

Mark a workout as completed.

**Request:**
```json
{
  "completed_at": "2026-06-26T18:30:00Z",
  "duration_minutes": 45,
  "exercises_completed": [
    {
      "exercise_id": "ex_001",
      "sets_completed": 3,
      "reps_achieved": [12, 10, 10]
    }
  ]
}
```

**Response (200):**
```json
{
  "message": "Workout marked as complete",
  "streak": {
    "current": 5,
    "workouts_this_week": 3
  }
}
```

### 4.3 POST /workouts/checkin

Weekly check-in (Pro only).

**Request:**
```json
{
  "week_number": 3,
  "difficulty_feedback": "too_easy",
  "comments": "Felt like I could do more"
}
```

**Response (200):**
```json
{
  "message": "Check-in recorded",
  "next_week_changes": {
    "intensity_increase": true,
    "new_exercises_added": 2
  }
}
```

### 4.4 GET /workouts/exercises

Get exercise library.

**Query Parameters:**
- `muscle_group` — Filter by muscle group
- `equipment` — Filter by equipment
- `difficulty` — Filter by difficulty
- `limit` — Max results

**Response (200):**
```json
{
  "exercises": [
    {
      "id": "ex_001",
      "name": "Push-ups",
      "description": "Standard push-up from plank position",
      "difficulty": "beginner",
      "equipment": "none",
      "muscle_groups": ["chest", "triceps", "shoulders"],
      "instructions": [
        "Start in plank position",
        "Lower chest to floor",
        "Push back up to starting position"
      ],
      "video_url": null
    }
  ]
}
```

---

## 5. Water

### 5.1 POST /water

Log water intake.

**Request:**
```json
{
  "amount_ml": 250,
  "logged_at": "2026-06-26T10:30:00Z"
}
```

**Response (201):**
```json
{
  "id": "water_log_uuid",
  "amount_ml": 250,
  "total_today_ml": 1500,
  "target_ml": 2450,
  "remaining_ml": 950
}
```

### 5.2 GET /water

Get water logs for a date.

**Response (200):**
```json
{
  "date": "2026-06-26",
  "total_ml": 1500,
  "target_ml": 2450,
  "target_type": "calculated",
  "logs": [
    {
      "id": "water_log_uuid",
      "amount_ml": 250,
      "logged_at": "2026-06-26T08:00:00Z"
    }
  ]
}
```

### 5.3 GET /water/target

Get user's daily water target.

**Response (200) — Free:**
```json
{
  "target_ml": 2000,
  "target_type": "fixed"
}
```

**Response (200) — Pro:**
```json
{
  "target_ml": 2450,
  "target_type": "calculated",
  "calculation_basis": {
    "weight_kg": 70,
    "activity_level": "moderate",
    "formula": "35ml/kg + 350ml (moderate activity bonus)"
  }
}
```

---

## 6. Weight

### 6.1 POST /weight

Log weight.

**Request:**
```json
{
  "weight_kg": 70.5,
  "date": "2026-06-26"
}
```

**Response (201):**
```json
{
  "id": "weight_log_uuid",
  "weight_kg": 70.5,
  "date": "2026-06-26",
  "change_from_previous": -0.5,
  "change_from_start": -2.0
}
```

### 6.2 GET /weight

Get weight logs.

**Query Parameters:**
- `from` — Start date
- `to` — End date
- `limit` — Max results

**Response (200):**
```json
{
  "logs": [
    {
      "id": "weight_log_uuid",
      "weight_kg": 70.5,
      "date": "2026-06-26"
    }
  ],
  "stats": {
    "current_weight": 70.5,
    "starting_weight": 72.5,
    "lowest_weight": 70.0,
    "highest_weight": 73.0,
    "total_change": -2.0
  }
}
```

---

## 7. Subscription

### 7.1 GET /subscription/status

Get current subscription status.

**Response (200) — Free:**
```json
{
  "tier": "FREE",
  "status": "active",
  "pro": false
}
```

**Response (200) — Pro:**
```json
{
  "tier": "PRO",
  "status": "active",
  "pro": true,
  "plan": "monthly",
  "started_at": "2026-06-01T00:00:00Z",
  "current_period_end": "2026-07-01T00:00:00Z",
  "razorpay_subscription_id": "sub_xxx"
}
```

### 7.2 POST /subscription/checkout

Create a checkout session.

**Request:**
```json
{
  "plan": "monthly"
}
```

**Response (200):**
```json
{
  "razorpay_order_id": "order_xxx",
  "amount": 19900,
  "currency": "INR",
  "razorpay_key": "rzp_live_xxx"
}
```

### 7.3 POST /subscription/verify

Verify payment after Razorpay callback.

**Request:**
```json
{
  "razorpay_payment_id": "pay_xxx",
  "razorpay_order_id": "order_xxx",
  "razorpay_signature": "signature_hash"
}
```

**Response (200):**
```json
{
  "message": "Payment verified",
  "subscription": {
    "tier": "PRO",
    "status": "active",
    "current_period_end": "2026-07-01T00:00:00Z"
  }
}
```

**Errors:**
- `400` — Invalid signature
- `402` — Payment failed

### 7.4 POST /subscription/cancel

Cancel Pro subscription.

**Request:** No body required

**Response (200):**
```json
{
  "message": "Subscription cancelled",
  "access_until": "2026-07-01T00:00:00Z"
}
```

---

## 8. Webhooks

### 8.1 POST /webhooks/razorpay

Razorpay payment webhook.

**Headers:**
- `X-Razorpay-Signature` — HMAC-SHA256 signature

**Request (payment.success):**
```json
{
  "event": "payment.captured",
  "payload": {
    "payment": {
      "entity": {
        "id": "pay_xxx",
        "order_id": "order_xxx",
        "amount": 19900,
        "status": "captured"
      }
    }
  }
}
```

**Response:** `200 OK` (always return 200 to Razorpay)

---

## 9. Error Format

All errors follow this format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

### Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid request data |
| `AUTHENTICATION_REQUIRED` | 401 | Missing or invalid token |
| `FORBIDDEN` | 403 | Insufficient permissions (Free tier) |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## 10. Rate Limits

| Endpoint | Limit |
|----------|-------|
| `/auth/*` | 5 requests/minute |
| `/user/*` | 60 requests/minute |
| `/foods/*` | 60 requests/minute |
| `/meals/*` | 60 requests/minute |
| `/workouts/*` | 30 requests/minute |
| `/water/*` | 30 requests/minute |
| `/weight/*` | 30 requests/minute |
| `/subscription/*` | 10 requests/minute |
| `/webhooks/*` | 100 requests/minute |

---

*End of API Specification*
