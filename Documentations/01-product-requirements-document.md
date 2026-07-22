# Product Requirements Document (PRD) — physiq-ai

**Version:** 3.0
**Date:** 2026-06-26
**Author:** physiq-ai team
**Status:** Active

---

## 1. Executive Summary

physiq-ai is a hyper-local, dataset-driven digital personal trainer built for the Indian market. It understands regional home-cooked Indian cuisine — from a coastal Andhra thali to simple upma — and provides automated, rule-based coaching at ₹199/month. The product is 100% offline-capable for core features, with optional cloud sync for cross-device access.

### Problem Statement

Global fitness applications fail the Indian market in three ways:
1. **Food databases are Western-centric** — they don't know what poha, rajma chawal, or bisibelebath is.
2. **Pricing is Western** — $9.99/month is a luxury for most Indian users.
3. **Coaching is generic** — no adaptation to Indian lifestyle, diet patterns, or regional preferences.

### Solution

A mobile-first fitness app with:
- A bundled Indian food database (300+ regional dishes)
- Rule-based personalized workout and meal plans
- Water and weight tracking
- Freemium model with a clear, binary upgrade path

### Business Model

| Tier | Price | Target |
|------|-------|--------|
| Free | ₹0 | Acquisition & retention engine |
| Pro | ₹199/month or ₹1,499/year | Revenue & premium features |

---

## 2. Target Persona

### Primary Persona: "Rahul, 24"

- **Age:** 18–35
- **Location:** Tier 1 or Tier 2 Indian city
- **Behavior:** Works out 3-4 times/week, eats mostly home-cooked food, tracks fitness sporadically
- **Pain points:** Doesn't know how many calories he's eating, can't afford a personal trainer (₹2,000-5,000/month), finds MyFitnessPal confusing because it doesn't have Indian foods
- **Motivation:** Wants to look good, feel energetic, and build muscle without spending lakhs on a gym + trainer
- **Price sensitivity:** Will pay ₹199/month if it delivers visible results

### Secondary Persona: "Priya, 28"

- **Age:** 25–35
- **Location:** Urban India
- **Behavior:** Busy professional, eats out occasionally, wants structured guidance
- **Pain points:** No time for meal planning, wants someone to tell her what to eat and what to do
- **Motivation:** Weight loss, energy, consistency

---

## 3. Product Scope

### In Scope (V1 — MVP)

1. **User authentication** (email/password)
2. **Onboarding quiz** (age, weight, height, goal, activity level, dietary preference)
3. **Food logging** (search Indian food database, select serving size, log to meal)
4. **Calorie dashboard** (daily total, remaining budget)
5. **Workout plans** (static 4-week progressive beginner program)
6. **Water tracking** (manual entry)
7. **Weight logging** (daily entry)
8. **Streak tracking** (consecutive days logged)
9. **Push notifications** (meal reminders, water reminders, workout reminders)
10. **Pro tier enforcement** (macro breakdown, personalized plans, progress charts)
11. **Payments** (Razorpay integration for subscriptions)
12. **Cross-platform** (web + Android + iOS from single codebase)

### Out of Scope (V1)

1. AI plate scanner (cost + accuracy issues — V2)
2. AI-generated coaching messages (V2)
3. Social features (leaderboards, sharing) (V2)
4. Custom exercise creation by users (V2)
5. Meal suggestions (V2)
6. Data export (V2)
7. Progress photos (V2)
8. Wearable integration (V3)
9. Regional language support (V3)
10. Video workout demonstrations (V3)

---

## 4. Feature Matrix & Paywall Architecture

### Core Principle

The Free tier must be **genuinely useful** — not a crippled demo. Users should be able to log meals, track calories, and follow a workout plan without paying. The Pro tier unlocks **personalization, depth, and insights** that become valuable once the user is already engaged.

### Feature Table

| Feature | Free Tier | Pro Tier |
|---------|-----------|----------|
| **Authentication** | ✅ Email/password | ✅ Email/password |
| **Onboarding quiz** | ✅ Full | ✅ Full |
| **Food logging** | ✅ Unlimited items, calories only | ✅ Unlimited items + full macro breakdown |
| **Food database** | ✅ 300+ Indian foods | ✅ 300+ Indian foods |
| **Calorie dashboard** | ✅ Daily total + remaining | ✅ Daily total + remaining + trend |
| **Workout plans** | ✅ 1 static 4-week beginner program | ✅ Personalized adaptive plans (rule-based) |
| **Water tracking** | ✅ Manual entry | ✅ Manual + smart target (weight + activity based) |
| **Weight logging** | ✅ Daily entry | ✅ Daily entry + trend chart |
| **Streak tracking** | ✅ Up to 30 days | ✅ Unlimited |
| **Push notifications** | ✅ Meal + water + workout reminders | ✅ All + weekly check-in reminders |
| **Macro breakdown** | ❌ | ✅ Protein, carbs, fat, fiber |
| **Macro targets** | ❌ | ✅ Auto-calculated from goal |
| **Progress charts** | ❌ | ✅ Weight trend, calorie trend, strength gains |
| **Weekly check-in** | ❌ | ✅ "Too easy / too hard / just right" feedback |
| **Adaptive plans** | ❌ | ✅ Plans adjust based on check-in feedback |
| **Progress photos** | ❌ | ✅ Side-by-side comparison |
| **Data export** | ❌ | ✅ CSV/JSON export |
| **AI plate scanner** | ❌ | ❌ (V2) |

### Paywall Triggers (Where Free Users See the Upgrade)

1. **After onboarding:** "Your personalized plan is ready — upgrade to Pro to see it"
2. **Food log screen:** "See your protein, carbs, and fat breakdown — Pro"
3. **Dashboard:** "Your weekly progress report is ready — Pro"
4. **Workout screen:** "Your plan adapts weekly in Pro — here's a preview"
5. **Water screen:** "Smart hydration target based on your body — Pro"

**Design principle:** Show a **blurred preview** or **teaser** of what Pro offers. Never block the user from completing a task they've already started.

---

## 5. User Stories

### Food Logging

- **As a user,** I want to search for "poha" and find it in the database so I can log my breakfast.
- **As a user,** I want to select my serving size (1 plate, 1 cup, 100g) so the calories are accurate.
- **As a user,** I want to see how many calories I've eaten today and how many I have left.
- **As a Pro user,** I want to see my protein, carbs, and fat breakdown so I can hit my macro targets.

### Workouts

- **As a user,** I want a workout plan that tells me exactly what to do today.
- **As a user,** I want the exercises to have instructions so I know how to do them correctly.
- **As a Pro user,** I want my plan to get harder as I get stronger.

### Water

- **As a user,** I want to tap a button to log 250ml of water.
- **As a Pro user,** I want the app to tell me how much water I should drink based on my weight.

### Weight

- **As a user,** I want to log my weight daily.
- **As a Pro user,** I want to see a chart of my weight over time.

### Notifications

- **As a user,** I want to be reminded to log my meals if I forget.
- **As a user,** I want to be reminded to drink water throughout the day.

---

## 6. Success Metrics

### North Star Metric

**Weekly Active Pro Users (WAPU)** — the number of Pro users who log at least 3 meals and 1 workout in a week.

### Key Metrics

| Metric | Target (Month 3) | Target (Month 6) | Target (Month 12) |
|--------|------------------|------------------|-------------------|
| Total downloads | 2,000 | 10,000 | 50,000 |
| Free users (registered) | 1,000 | 5,000 | 25,000 |
| Pro users (paying) | 30 | 150 | 750 |
| Free-to-Pro conversion rate | 3% | 3% | 3% |
| Day-7 retention (Free) | 25% | 30% | 35% |
| Day-30 retention (Free) | 10% | 15% | 20% |
| Day-30 retention (Pro) | 40% | 50% | 60% |
| Monthly churn (Pro) | <15% | <10% | <8% |
| Monthly recurring revenue (MRR) | ₹5,970 | ₹29,850 | ₹1,49,250 |

---

## 7. Assumptions & Constraints

### Assumptions

1. Users have smartphones (Android 8+ or iOS 13+).
2. Users are comfortable with English (regional languages in V3).
3. Users have basic nutrition knowledge (know what calories are).
4. The bundled food database covers 80% of commonly eaten Indian home-cooked meals.
5. Rule-based personalization is sufficient for V1 (no AI needed).

### Constraints

1. **Budget:** ₹0 infrastructure cost for first 1,000 users (free tiers only).
2. **Time:** Solo developer, 2 hours/day, MVP in 8 weeks.
3. **Technical:** Single codebase for web + mobile (no separate native app in V1).
4. **Legal:** Must comply with Indian data protection laws (IT Act 2000, upcoming DPDP Act).

---

## 8. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Users don't pay (staying on Free) | Medium | High | Strong Pro value prop, clear paywall triggers |
| Food database is incomplete | High | Medium | Allow custom food creation (Pro), expand database based on user requests |
| High churn after Month 1 | High | High | Weekly check-ins, streak rewards, progress visibility |
| AI costs exceed revenue | High | High | Defer AI to V2, use rule-based systems in V1 |
| User acquisition is slow | Medium | Medium | Content marketing, community engagement, referral program |
| Technical debt from fast MVP | Medium | Medium | Document known issues, plan refactoring sprints |

---

## 9. Release Plan

### V1 (MVP) — 8 weeks
- Auth, onboarding, food logging, calorie dashboard, static workouts, water, weight, streaks, payments

### V1.1 — 2 weeks after V1
- Bug fixes, performance improvements, notification tuning

### V1.2 — 4 weeks after V1
- Macro breakdown, progress charts, weekly check-in

### V2 — 8 weeks after V1
- AI plate scanner, meal suggestions, progress photos, data export

### V3 — 12 weeks after V1
- Regional languages, video demonstrations, wearable integration

---

## 10. Glossary

| Term | Definition |
|------|-----------|
| BMR | Basal Metabolic Rate — calories burned at rest |
| TDEE | Total Daily Energy Expenditure — BMR × activity factor |
| Macro | Macronutrient (protein, carbohydrate, fat) |
| Streak | Consecutive days of logging at least one meal |
| WAU | Weekly Active Users |
| MRR | Monthly Recurring Revenue |
| Churn | Percentage of subscribers who cancel per month |

---

*End of PRD*
