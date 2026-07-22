# Internal Knowledge Base (Wiki) — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Overview

This document serves as the internal knowledge base for the physiq-ai project. It contains technical decisions, environment setup, third-party service configurations, and daily development notes.

**⚠️ SECURITY WARNING:** This document contains references to API keys, service credentials, and internal URLs. Never commit sensitive values to public repositories. Use environment variables and `.env.local` for secrets.

---

## 2. Table of Contents

- [Project Overview](#3-project-overview)
- [Architecture Decisions](#4-architecture-decisions)
- [Environment Variables](#5-environment-variables)
- [Third-Party Services](#6-third-party-services)
- [Development Notes](#7-development-notes)
- [Database Notes](#8-database-notes)
- [Deployment Notes](#9-deployment-notes)
- [Troubleshooting](#10-troubleshooting)
- [API Quirks](#11-api-quirks)
- [Contact & Resources](#12-contact--resources)

---

## 3. Project Overview

### 3.1 What We're Building

physiq-ai is a hyper-local, dataset-driven digital personal trainer for the Indian market. It understands regional Indian cuisine and provides automated coaching at ₹199/month.

### 3.2 Key Metrics

| Metric | Target |
|--------|--------|
| Time to MVP | 8 weeks |
| Monthly infrastructure cost | ₹0 (first 1,000 users) |
| Target MRR (Month 3) | ₹30,000 |
| Target MRR (Month 6) | ₹1,50,000 |

### 3.3 Team

| Role | Person | Contact |
|------|--------|---------|
| Founder / Developer | You | you@email.com |
| Product | You | you@email.com |
| QA | You (for now) | — |

---

## 4. Architecture Decisions

### 4.1 ADR-001: Next.js over React Native

**Context:** Need to ship on web + mobile with a single codebase.

**Decision:** Use Next.js 14 with Capacitor for mobile. Not Expo, not pure React Native.

**Reasoning:**
- Next.js gives us web deployment out of the box
- Capacitor wraps web app as native — single codebase
- API routes eliminate separate backend deployment
- Vercel is optimized for Next.js

**Trade-offs:**
- Capacitor has less native feel than Expo
- Some native plugins may not be available
- Camera access requires more setup than Expo

**Date:** 2026-06-26

---

### 4.2 ADR-002: Supabase over Turso

**Context:** Original plan used Turso (edge SQLite). Changed to Supabase.

**Decision:** Use Supabase (PostgreSQL).

**Reasoning:**
- Built-in auth (Turso has no auth)
- Row-Level Security for data isolation
- Real-time subscriptions
- Better connection pooling for serverless
- More mature ecosystem

**Trade-offs:**
- PostgreSQL is heavier than SQLite
- Vendor lock-in (but data is portable)
- Free tier limited to 500MB

**Date:** 2026-06-26

---

### 4.3 ADR-003: Rule-Based over AI Personalization

**Context:** Original plan used OpenRouter (Llama) for AI coaching.

**Decision:** Use rule-based systems for workout and meal personalization in V1.

**Reasoning:**
- AI API costs scale with usage (unpredictable)
- Llama-8b free tier is unreliable
- Rule-based is faster and more testable
- AI can be added in V2 when revenue justifies it

**Trade-offs:**
- Less "intelligent" than AI
- More manual logic to write
- Harder to market as "AI-powered"

**Date:** 2026-06-26

---

### 4.4 ADR-004: Razorpay over Stripe

**Context:** Need payment processing for Indian market.

**Decision:** Use Razorpay.

**Reasoning:**
- UPI support (critical for India)
- Indian rupee billing
- Lower fees for domestic payments
- Better Indian compliance

**Trade-offs:**
- Not available outside India
- International payments require Razorpay International

**Date:** 2026-06-26

---

## 5. Environment Variables

### 5.1 Required Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_JWT_SECRET=your-jwt-secret-here

# Razorpay
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=xxxxxxxxxx
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxx

# OneSignal
ONESIGNAL_APP_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
ONESIGNAL_REST_API_KEY=xxxxxxxxxx

# Sentry (optional)
SENTRY_DSN=https://xxxxxxxxxx@o123456.ingest.sentry.io/123456
SENTRY_AUTH_TOKEN=xxxxxxxxxx

# App Config
NEXT_PUBLIC_APP_NAME=physiq-ai
NEXT_PUBLIC_APP_URL=https://physiq-ai.vercel.app
NODE_ENV=production
```

### 5.2 Variable Naming Convention

| Prefix | Description | Example |
|--------|-------------|---------|
| `NEXT_PUBLIC_` | Exposed to browser | `NEXT_PUBLIC_SUPABASE_URL` |
| (no prefix) | Server-side only | `SUPABASE_SERVICE_ROLE_KEY` |

### 5.3 How to Access

```typescript
// Client-side
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

// Server-side only
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
```

**⚠️ NEVER put service role key in NEXT_PUBLIC_ variables!**

---

## 6. Third-Party Services

### 6.1 Supabase

- **Project URL:** https://xxxxxxxxx.supabase.co
- **Dashboard:** https://supabase.com/dashboard/project/xxxxxxxxx
- **API Keys:** Settings → API
- **Database:** Settings → Database → Tables
- **RLS:** Settings → Authentication → Policies
- **Backups:** Settings → Database → Backups
- **Support:** support@supabase.com

**Free Tier Limits:**
- Database: 500MB
- Bandwidth: 2GB
- Auth users: Unlimited
- Daily backups: 7 days

---

### 6.2 Vercel

- **Dashboard:** https://vercel.com/your-org/physiq-ai
- **Production URL:** https://physiq-ai.vercel.app
- **Staging URL:** https://staging.physiq-ai.vercel.app
- **Environment Variables:** Settings → Environment Variables
- **Deployments:** Deployments tab
- **Analytics:** Analytics tab

**Free Tier Limits:**
- Bandwidth: 100GB
- Function invocations: 1M
- Build minutes: 6000
- Serverless function timeout: 10s (Hobby)

---

### 6.3 Razorpay

- **Dashboard:** https://dashboard.razorpay.com
- **API Keys:** Settings → API Keys → Generate Key
- **Webhooks:** Settings → Webhooks → Add Webhook
- **Subscription Plans:** Settings → Subscriptions → Plans
- **Support:** https://razorpay.com/support/

**Webhook URL:** `https://physiq-ai.vercel.app/api/webhooks/razorpay`

**Test Cards:**
- Card: 4111 1111 1111 1111
- UPI: `success@razorpay`
- Expiry: Any future date
- CVV: Any 3 digits

---

### 6.4 OneSignal

- **Dashboard:** https://onesignal.com/apps/xxxxxxxx-xxxx
- **App Settings:** Settings → Web Configuration
- **API Keys:** Settings → Keys & IDs
- **Push Sender:** Settings → Push Sender → Add (for Android/iOS)

**Setup Steps:**
1. Create app in OneSignal
2. Add web platform
3. Add Android platform (upload Firebase server key)
4. Add iOS platform (upload APNs auth key)
5. Copy app ID and API key to env vars

---

### 6.5 Google Play Console

- **Console:** https://play.google.com/console
- **Developer Account:** $25 one-time fee
- **App Listing:** Policy → App Content
- **Release:** Production → Create new release

---

### 6.6 Apple Developer Portal

- **Portal:** https://developer.apple.com
- **Developer Account:** $99/year
- **App ID:** physiq-ai
- **Certificates:** Certificates, Identifiers & Profiles

---

## 7. Development Notes

### 2026-06-26: Project Kickoff

- Decided on Next.js + Capacitor over Expo
- Decided on Supabase over Turso
- Removed AI features from V1 to reduce costs
- Created initial PRD and architecture docs
- Set up GitHub repository

**Decision needed:**
- Which 300 foods to include in initial database?
- Which 20 exercises to include in initial workout plan?

---

### 2026-06-26: Database Schema Finalized

- 14 tables in final schema
- Added RLS policies for all tables
- Added calorie and water calculation functions
- Created seed data for food and exercises

**Open questions:**
- Should we add measurement units beyond grams?
- How to handle regional food name translations?

---

## 8. Database Notes

### 8.1 Common Queries

#### Get today's meal summary

```sql
SELECT
  ml.meal_type,
  SUM(fd.calories * mli.quantity) as total_calories,
  SUM(fd.protein * mli.quantity) as total_protein,
  SUM(fd.carbs * mli.quantity) as total_carbs,
  SUM(fd.fat * mli.quantity) as total_fat
FROM meal_logs ml
JOIN meal_log_items mli ON ml.id = mli.meal_log_id
JOIN food_dictionary fd ON mli.food_id = fd.id
WHERE ml.user_id = $1
  AND ml.date = CURRENT_DATE
GROUP BY ml.meal_type;
```

#### Get water total for today

```sql
SELECT SUM(amount_ml) as total_ml
FROM water_logs
WHERE user_id = $1
  AND DATE(logged_at) = CURRENT_DATE;
```

#### Get weight trend (last 30 days)

```sql
SELECT date, weight_kg
FROM weight_logs
WHERE user_id = $1
  AND date >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY date;
```

#### Calculate streak

```sql
WITH dates AS (
  SELECT DISTINCT DATE(logged_at) as log_date
  FROM water_logs
  WHERE user_id = $1
  ORDER BY log_date DESC
)
SELECT COUNT(*) as streak
FROM dates
WHERE log_date >= CURRENT_DATE - (
  SELECT COUNT(*) FROM dates d2
  WHERE d2.log_date >= CURRENT_DATE - INTERVAL '30 days'
  AND NOT EXISTS (
    SELECT 1 FROM dates d3
    WHERE d3.log_date = d2.log_date + 1
  )
);
```

### 8.2 Index Recommendations

| Table | Index | Reason |
|-------|-------|--------|
| meal_logs | (user_id, date) | Frequent date-range queries |
| water_logs | (user_id, DATE(logged_at)) | Daily water total |
| weight_logs | (user_id, date) | Weight trend queries |
| food_dictionary | GIN(english_name) | Search |
| food_dictionary | GIN(regional_aliases) | Regional search |

### 8.3 Migration History

| Migration | Date | Description |
|-----------|------|-------------|
| 001 | 2026-06-26 | Initial schema (all tables) |
| 002 | — | — |
| 003 | — | — |

---

## 9. Deployment Notes

### 9.1 Deployment Checklist (Quick)

```bash
# Pre-deploy
npm run lint
npm run type-check
npm run test
npm run build

# Deploy to staging
npx vercel --staging

# Run E2E tests
npm run test:e2e

# Deploy to production
npx vercel --prod

# Post-deploy
curl -I https://physiq-ai.vercel.app
```

### 9.2 Environment Variables in Vercel

Set these in Vercel dashboard (Settings → Environment Variables):

| Variable | Environment |
|----------|-------------|
| NEXT_PUBLIC_SUPABASE_URL | Production, Preview, Development |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Production, Preview, Development |
| SUPABASE_SERVICE_ROLE_KEY | Production only |
| RAZORPAY_KEY_ID | Production only |
| RAZORPAY_KEY_SECRET | Production only |
| RAZORPAY_WEBHOOK_SECRET | Production only |
| NEXT_PUBLIC_RAZORPAY_KEY_ID | Production, Preview, Development |
| ONESIGNAL_APP_ID | Production, Preview |
| ONESIGNAL_REST_API_KEY | Production only |

### 9.3 Common Deployment Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Build fails: "Module not found" | Missing dependency | Run `npm install` |
| Build fails: "Type error" | TypeScript error | Run `npm run type-check` locally |
| 500 error on API routes | Missing env var | Check Vercel env vars |
| CORS error | Wrong origin | Add domain to Supabase Auth → URL Configuration |
| Slow API responses | Cold start | Upgrade Vercel or use edge functions |

---

## 10. Troubleshooting

### 10.1 Supabase Issues

**Problem:** "Invalid API key"
- Check that `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- Check that key is not expired
- Regenerate key in Supabase dashboard if needed

**Problem:** "Row-Level Security policy violation"
- Check that RLS is enabled on the table
- Check that the policy allows the operation
- Check that `auth.uid()` matches the user's ID

**Problem:** "Too many connections"
- Check active connections in Supabase dashboard
- Consider using connection pooling
- Upgrade to Supabase Pro

### 10.2 Razorpay Issues

**Problem:** "Payment failed"
- Check Razorpay dashboard for error details
- Verify API keys match (test vs live)
- Check if user's bank supports UPI/card

**Problem:** "Webhook not received"
- Verify webhook URL is correct
- Check webhook secret matches
- Check if Vercel function is deployed

### 10.3 Vercel Issues

**Problem:** "Function timeout"
- Vercel free tier has 10s timeout
- Optimize slow queries
- Consider using edge functions

**Problem:** "Build failed"
- Check build logs in Vercel dashboard
- Run `npm run build` locally to reproduce
- Check for missing environment variables

### 10.4 Capacitor Issues

**Problem:** "Camera not working"
- Check camera permissions in Android/iOS
- Verify `capacitor.config.ts` has correct plugin config
- Test on physical device (not simulator)

**Problem:** "Push notifications not received"
- Check OneSignal setup
- Verify APNs/Firebase keys
- Check notification permissions

---

## 11. API Quirks

### 11.1 Supabase

- Timestamps are returned as ISO 8601 strings, not Date objects
- JSONB columns need to be parsed manually
- `auth.uid()` only works inside RLS policies with valid JWT
- `.select('*')` with joins requires explicit foreign key relationships

### 11.2 Razorpay

- Amounts are in paise (₹199 = 19900 paise)
- Webhook payload is nested under `payload.payment.entity`
- Signature verification requires raw request body (not parsed JSON)
- Subscription plans must be created in Razorpay dashboard first

### 11.3 OneSignal

- Web push requires HTTPS
- iOS push requires APNs auth key (not certificate)
- Notification delivery is not instant (can take 1-5 minutes)
- Tags are limited to 100 per player

### 11.4 Next.js

- API routes have a 10s timeout on Vercel free tier
- `fetch` in API routes doesn't follow redirects by default
- Environment variables prefixed with `NEXT_PUBLIC_` are inlined at build time
- Middleware runs on Edge Runtime (no Node.js APIs)

---

## 12. Contact & Resources

### 12.1 Useful Links

| Resource | URL |
|----------|-----|
| Next.js Docs | https://nextjs.org/docs |
| Supabase Docs | https://supabase.com/docs |
| Drizzle ORM Docs | https://orm.drizzle.team/docs |
| Capacitor Docs | https://capacitorjs.com/docs |
| Razorpay Docs | https://razorpay.com/docs |
| OneSignal Docs | https://documentation.onesignal.com |
| Tailwind CSS Docs | https://tailwindcss.com/docs |
| shadcn/ui Docs | https://ui.shadcn.com/docs |
| Playwright Docs | https://playwright.dev/docs |

### 12.2 Code Snippets

#### Supabase Client (Browser)

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default supabase;
```

#### Supabase Client (Server)

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

export default supabaseAdmin;
```

#### Fetch with Auth

```typescript
const response = await fetch('/api/meals', {
  headers: {
    Authorization: `Bearer ${session.access_token}`,
  },
});
```

#### Razorpay Checkout

```typescript
const options = {
  key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  amount: 19900, // ₹199 in paise
  currency: 'INR',
  name: 'physiq-ai',
  description: 'Pro Subscription',
  order_id: orderId,
  handler: function (response) {
    // Handle success
  },
  prefill: {
    email: userEmail,
  },
  theme: {
    color: '#10B981',
  },
};

const rzp = new window.Razorpay(options);
rzp.open();
```

---

### 12.3 Emergency Contacts

| Service | Contact |
|---------|---------|
| Supabase Support | https://supabase.com/support |
| Vercel Support | https://vercel.com/support |
| Razorpay Support | https://razorpay.com/support |
| GitHub Support | https://support.github.com |

---

*End of Internal Knowledge Base*
