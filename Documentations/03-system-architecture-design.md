# System Architecture Design — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Architecture Overview

physiq-ai uses a **monorepo architecture** with a single Next.js application serving both web and mobile (via Capacitor). The backend is embedded in the same repository as API routes. Data is stored in Supabase (PostgreSQL) with row-level security.

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENTS                                  │
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐       │
│  │   Web App    │    │  Android App │    │   iOS App    │       │
│  │  (Browser)   │    │  (Capacitor) │    │  (Capacitor) │       │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘       │
│         │                   │                   │                │
│         └───────────────────┼───────────────────┘                │
│                             │                                    │
│                        HTTPS / REST                              │
│                             │                                    │
└─────────────────────────────┼────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      VERCEL (Hosting)                            │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                   Next.js Application                    │    │
│  │                                                          │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │    │
│  │  │  Frontend    │  │  API Routes  │  │  Middleware  │  │    │
│  │  │  (React)     │  │  (FastAPI-   │  │  (Auth +     │  │    │
│  │  │              │  │   style)     │  │   Tier Check)│  │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │    │
│  │                                                          │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
         ┌────────────────────┼────────────────────┐
         │                    │                    │
         ▼                    ▼                    ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│    Supabase     │  │    Razorpay     │  │    OneSignal    │
│  (PostgreSQL +  │  │  (Payments +    │  │  (Push          │
│   Auth + Realtime│  │   Subscriptions)│  │   Notifications)│
│   + Storage)    │  │                 │  │                 │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

---

## 2. Technology Stack

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Frontend** | Next.js 14 (React 18) | SSR for SEO, API routes for backend, single codebase for web + mobile |
| **Mobile wrapper** | Capacitor 5 | Wraps web app as native, access to camera/notifications, faster than React Native for solo dev |
| **Styling** | Tailwind CSS + shadcn/ui | Rapid UI development, consistent design system |
| **State management** | Zustand | Lightweight, no boilerplate, works across web and mobile |
| **Backend** | Next.js API routes | Same repo, no separate server deployment, Vercel-native |
| **Database** | Supabase (PostgreSQL) | Built-in auth, row-level security, real-time subscriptions, generous free tier |
| **ORM** | Drizzle ORM | Type-safe SQL, migrations, works with Supabase |
| **Authentication** | Supabase Auth | Email/password, JWT tokens, session management built-in |
| **Payments** | Razorpay | Indian market, UPI support, subscriptions, low fees (2%) |
| **Push notifications** | OneSignal | Free tier, works on web + mobile, easy integration |
| **Hosting** | Vercel | Free tier for hobby, auto-deploys from Git, edge functions |
| **CI/CD** | GitHub Actions | Automated testing and deployment |
| **Monitoring** | Vercel Analytics + Sentry | Performance monitoring, error tracking |

---

## 3. Monorepo Structure

```
physiq-ai/
├── apps/
│   ├── web/                    # Next.js web app (deployed to Vercel)
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   ├── signup/
│   │   │   │   └── forgot-password/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── log-meal/
│   │   │   │   ├── log-workout/
│   │   │   │   ├── log-water/
│   │   │   │   ├── log-weight/
│   │   │   │   ├── profile/
│   │   │   │   ├── paywall/
│   │   │   │   └── settings/
│   │   │   ├── api/
│   │   │   │   ├── auth/
│   │   │   │   ├── meals/
│   │   │   │   ├── workouts/
│   │   │   │   ├── water/
│   │   │   │   ├── weight/
│   │   │   │   ├── subscription/
│   │   │   │   └── webhooks/
│   │   │   └── onboarding/
│   │   ├── lib/
│   │   │   ├── supabase/
│   │   │   ├── utils/
│   │   │   ├── constants/
│   │   │   └── hooks/
│   │   ├── components/
│   │   │   ├── ui/           # shadcn/ui components
│   │   │   ├── layout/
│   │   │   ├── forms/
│   │   │   └── dashboard/
│   │   ├── public/
│   │   ├── styles/
│   │   ├── middleware.ts
│   │   ├── next.config.js
│   │   ├── tailwind.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── mobile/                 # Capacitor config for native builds
│       ├── android/
│       ├── ios/
│       ├── capacitor.config.ts
│       └── package.json
│
├── packages/
│   ├── shared-types/           # Shared TypeScript types
│   │   ├── src/
│   │   │   ├── user.ts
│   │   │   ├── meal.ts
│   │   │   ├── workout.ts
│   │   │   └── subscription.ts
│   │   └── package.json
│   │
│   ├── database/               # Drizzle schema + migrations
│   │   ├── src/
│   │   │   ├── schema/
│   │   │   │   ├── users.ts
│   │   │   │   ├── food-dictionary.ts
│   │   │   │   ├── meal-logs.ts
│   │   │   │   ├── workouts.ts
│   │   │   │   ├── water-logs.ts
│   │   │   │   ├── weight-logs.ts
│   │   │   │   └── subscriptions.ts
│   │   │   ├── migrations/
│   │   │   └── client.ts
│   │   └── package.json
│   │
│   └── constants/              # App-wide constants
│       ├── src/
│       │   ├── food-data.ts    # Bundled food database
│       │   ├── exercise-data.ts
│       │   └── config.ts
│       └── package.json
│
├── turbo.json                  # Turborepo config
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 4. Data Flow Architecture

### 4.1 Request Lifecycle (Web)

```
User Action (React Component)
    │
    ▼
API Call (fetch/axios to /api/...)
    │
    ▼
Next.js API Route (pages/api/...)
    │
    ├── Middleware: Verify JWT token
    ├── Middleware: Check user tier (Free/Pro)
    │
    ▼
Business Logic (lib/services/...)
    │
    ▼
Database Query (Drizzle ORM → Supabase)
    │
    ▼
Response (JSON)
    │
    ▼
UI Update (React state)
```

### 4.2 Request Lifecycle (Mobile)

```
User Action (React Native-style component)
    │
    ▼
Same API call (fetch/axios to /api/...)
    │
    ▼
[Rest is identical to web]
    │
    ▼
Response (JSON)
    │
    ▼
UI Update (React state)
```

### 4.3 Offline Strategy

For V1, the app requires internet for all operations (Supabase is cloud-hosted). In V2, we can add:
- Local SQLite cache via Capacitor SQLite plugin
- Background sync when connection restores
- Optimistic UI updates

---

## 5. Authentication Architecture

### 5.1 JWT Token Flow

```
[User signs in]
    │
    ▼
Supabase Auth: email + password → JWT token + refresh token
    │
    ▼
Store: access_token (memory), refresh_token (httpOnly cookie)
    │
    ▼
Each API request: Authorization: Bearer <access_token>
    │
    ▼
Middleware: Verify token → Extract user_id → Attach to request
    │
    ▼
If expired: Refresh token → New access_token
    │
    ▼
If refresh expired: Redirect to login
```

### 5.2 Row-Level Security (RLS)

All database tables have RLS policies:

```sql
-- Example: Users can only read their own data
CREATE POLICY "Users can view own data"
ON meal_logs
FOR SELECT
USING (auth.uid() = user_id);

-- Example: Users can only insert their own data
CREATE POLICY "Users can insert own data"
ON meal_logs
FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

---

## 6. Tier Enforcement Architecture

### 6.1 Server-Side Enforcement

**Critical:** Never trust the client. All tier checks happen server-side.

```typescript
// middleware.ts (Next.js)
export async function middleware(request: NextRequest) {
  const token = request.cookies.get('sb-access-token')?.value;
  
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  const user = await verifyToken(token);
  
  // Check if route requires Pro
  const proOnlyRoutes = ['/api/meal/macro', '/api/workout/personalized'];
  
  if (proOnlyRoutes.some(route => request.nextUrl.pathname.startsWith(route))) {
    if (user.tier === 'FREE') {
      return NextResponse.json(
        { error: 'Pro subscription required' },
        { status: 403 }
      );
    }
  }
}
```

### 6.2 Feature Flag System

```typescript
// lib/features.ts
export const features = {
  macroBreakdown: { free: false, pro: true },
  personalizedWorkouts: { free: false, pro: true },
  smartWaterTarget: { free: false, pro: true },
  progressCharts: { free: false, pro: true },
  dataExport: { free: false, pro: true },
  aiPlateScanner: { free: false, pro: false }, // V2
};

export function hasAccess(userTier: 'FREE' | 'PRO', feature: keyof typeof features): boolean {
  return features[feature][userTier];
}
```

---

## 7. Third-Party Integrations

### 7.1 Razorpay (Payments)

```
[User taps "Upgrade"]
    │
    ▼
Frontend: Opens Razorpay checkout (popup/redirect)
    │
    ▼
User: Enters UPI/card/netbanking details
    │
    ▼
Razorpay: Processes payment
    │
    ▼
Webhook: POST /api/webhooks/razorpay
    │
    ▼
Backend: Verify signature → Update subscription status
    │
    ▼
Frontend: Poll /api/subscription/status → Show Pro features
```

### 7.2 OneSignal (Push Notifications)

```
[Admin/System triggers notification]
    │
    ▼
OneSignal API: Create notification
    │
    ▼
OneSignal: Deliver to user devices
    │
    ▼
Client: Receive notification → Show alert
    │
    ▼
User taps notification → Open app to relevant screen
```

### 7.3 Supabase (Database + Auth)

```
[Application startup]
    │
    ▼
Initialize Supabase client with URL + anon key
    │
    ▼
All database queries go through Supabase client (with RLS)
    │
    ▼
Auth state changes → Update React context → Re-render UI
```

---

## 8. Security Architecture

### 8.1 Security Layers

| Layer | Implementation |
|-------|---------------|
| **Transport** | HTTPS enforced (Vercel default) |
| **Authentication** | JWT tokens, httpOnly cookies for refresh |
| **Authorization** | Row-Level Security (RLS) in Supabase |
| **API protection** | Rate limiting (Vercel WAF or Upstash) |
| **Input validation** | Zod schemas on all API routes |
| **Secrets** | Environment variables (Vercel dashboard) |
| **Dependency scanning** | GitHub Dependabot, npm audit |

### 8.2 Rate Limiting

```typescript
// Apply to sensitive endpoints
const rateLimit = {
  '/api/auth/login': '5 requests per minute',
  '/api/auth/signup': '3 requests per minute',
  '/api/subscription/checkout': '3 requests per minute',
  '/api/meals': '60 requests per minute',
  '/api/webhooks/razorpay': '100 requests per minute',
};
```

---

## 9. Scalability Considerations

### 9.1 Current Scale (0-1,000 users)

- Vercel free tier: 100GB bandwidth, 1M function invocations
- Supabase free tier: 500MB database, 2GB bandwidth
- OneSignal free tier: Unlimited notifications
- Cost: ₹0/month

### 9.2 Growth Scale (1,000-10,000 users)

- Vercel Pro: ₹1,600/month for 1TB bandwidth
- Supabase Pro: ₹1,900/month for 8GB database, 50GB bandwidth
- OneSignal: Still free
- Cost: ~₹3,500/month

### 9.3 Scale (10,000+ users)

- Vercel Enterprise or AWS
- Supabase Pro or self-hosted PostgreSQL
- OneSignal paid tier
- Cost: ₹15,000-30,000/month

---

## 10. Monitoring & Observability

| Tool | Purpose |
|------|---------|
| Vercel Analytics | Web vitals, page performance |
| Sentry | Error tracking, crash reporting |
| Supabase Dashboard | Database performance, query logs |
| Razorpay Dashboard | Payment analytics, refunds |
| OneSignal Dashboard | Notification delivery rates |
| GitHub Actions | CI/CD pipeline status |

---

*End of System Architecture Design*
