# Deployment/Release Plan — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Deployment Overview

This document outlines the process for deploying physiq-ai from development to production, including environment setup, CI/CD pipeline, and release checklists.

---

## 2. Environments

| Environment | URL | Purpose | Database |
|-------------|-----|---------|----------|
| **Local** | localhost:3000 | Development | Local Supabase or dev project |
| **Staging** | staging.physiq-ai.vercel.app | Pre-production testing | Staging Supabase project |
| **Production** | physiq-ai.vercel.app | Live users | Production Supabase project |

---

## 3. Infrastructure

### 3.1 Hosting (Vercel)

| Setting | Value |
|---------|-------|
| Framework | Next.js 14 |
| Build Command | `npm run build` |
| Output Directory | `.next` |
| Node Version | 18.x |
| Region | Mumbai (bom1) — closest to Indian users |

### 3.2 Database (Supabase)

| Setting | Value |
|---------|-------|
| Plan | Free (upgrade to Pro at 1,000 users) |
| Region | Singapore (closest to India) |
| PostgreSQL Version | 15 |
| Daily Backups | 7 days (free tier) |

### 3.3 Payments (Razorpay)

| Setting | Value |
|---------|-------|
| Mode | Live (production) |
| Webhook URL | https://physiq-ai.vercel.app/api/webhooks/razorpay |
| Currency | INR |

### 3.4 Push Notifications (OneSignal)

| Setting | Value |
|---------|-------|
| Platforms | Web, Android, iOS |
| Free Tier | Unlimited notifications |

---

## 4. CI/CD Pipeline

### 4.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run type check
        run: npm run type-check
      
      - name: Run unit tests
        run: npm run test -- --coverage
      
      - name: Run integration tests
        run: npm run test:integration
        env:
          DATABASE_URL: ${{ secrets.STAGING_DATABASE_URL }}
          SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.STAGASE_SERVICE_ROLE_KEY }}

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
      
      - name: Deploy to Vercel (Staging)
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--staging'
          scope: ${{ secrets.VERCEL_SCOPE }}

  e2e:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Install Playwright
        run: npx playwright install --with-deps
      
      - name: Run E2E tests
        run: npm run test:e2e
        env:
          BASE_URL: ${{ secrets.STAGING_URL }}

  deploy-production:
    needs: e2e
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to Vercel (Production)
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
          scope: ${{ secrets.VERCEL_SCOPE }}
```

### 4.2 Branch Strategy

```
main (production) ←── develop (staging) ←── feature/*
                                    ←── fix/*
                                    ←── release/*
```

| Branch | Deploys To | Auto-deploy |
|--------|-----------|-------------|
| `feature/*` | None | No |
| `develop` | Staging | Yes |
| `main` | Production | Yes (after tests pass) |

---

## 5. Pre-Release Checklist

### 5.1 Code Quality

- [ ] All tests pass (unit, integration, E2E)
- [ ] No linting errors
- [ ] No TypeScript errors
- [ ] Code reviewed by at least one other person
- [ ] No `console.log` statements in production code
- [ ] No hardcoded secrets or API keys

### 5.2 Functionality

- [ ] User can sign up and sign in
- [ ] Onboarding quiz works end-to-end
- [ ] Food logging works (search, select, log)
- [ ] Calorie dashboard updates correctly
- [ ] Water tracking works
- [ ] Weight logging works
- [ ] Workout plan displays correctly
- [ ] Push notifications are delivered
- [ ] Pro features are locked for Free users
- [ ] Pro features are unlocked for Pro users
- [ ] Razorpay payment flow works
- [ ] Subscription status updates correctly

### 5.3 Performance

- [ ] Lighthouse performance score > 80
- [ ] First contentful paint < 2s
- [ ] Time to interactive < 3s
- [ ] API response times < 500ms (p95)
- [ ] Database query times < 100ms (p95)
- [ ] Images optimized (< 1MB each)
- [ ] Bundle size < 5MB

### 5.4 Security

- [ ] HTTPS enforced on all routes
- [ ] Row-Level Security enabled on all tables
- [ ] Rate limiting configured on auth routes
- [ ] Input validation on all API routes
- [ ] CORS configured correctly
- [ ] Environment variables not exposed to client
- [ ] Webhook signature verification works

### 5.5 Accessibility

- [ ] Color contrast meets WCAG AA
- [ ] All images have alt text
- [ ] All form inputs have labels
- [ ] Focus states are visible
- [ ] Touch targets are at least 44x44px

### 5.6 Cross-Platform

- [ ] Works on Chrome (desktop)
- [ ] Works on Safari (desktop)
- [ ] Works on Chrome (Android)
- [ ] Works on Safari (iOS)
- [ ] Responsive at 320px, 768px, 1920px

---

## 6. Release Process

### 6.1 Step-by-Step Release

#### Step 1: Prepare Release

```bash
# Create release branch from develop
git checkout develop
git pull origin develop
git checkout -b release/v1.0.0

# Update version in package.json
npm version 1.0.0

# Update CHANGELOG.md
# Add release notes

# Commit and push
git add .
git commit -m "chore: release v1.0.0"
git push origin release/v1.0.0
```

#### Step 2: Create Pull Request

- PR: `release/v1.0.0` → `main`
- Title: `Release v1.0.0`
- Description: Include release notes, test results, known issues
- Required reviewers: 1

#### Step 3: Run Final Checks

- [ ] All CI checks pass
- [ ] E2E tests pass on staging
- [ ] Manual testing completed
- [ ] Database migrations reviewed
- [ ] Environment variables confirmed in Vercel

#### Step 4: Merge and Deploy

```bash
# Merge PR to main
# Vercel auto-deploys to production

# Verify deployment
curl -I https://physiq-ai.vercel.app
# Expected: 200 OK
```

#### Step 5: Post-Deploy Verification

- [ ] Visit production URL
- [ ] Sign up a test user
- [ ] Complete onboarding
- [ ] Log a test meal
- [ ] Verify push notification received
- [ ] Check Vercel Analytics for errors
- [ ] Check Sentry for crashes

#### Step 6: Tag Release

```bash
git checkout main
git pull origin main
git tag -a v1.0.0 -m "Release v1.0.0: Initial public release"
git push origin v1.0.0
```

---

## 7. Database Migration Strategy

### 7.1 Adding Migrations

```bash
# After changing schema in drizzle
npm run db:generate

# Review generated SQL in /drizzle/
# If correct:
npm run db:push

# For production, generate SQL and apply via Supabase dashboard:
npm run db:generate
# Copy SQL from /drizzle/ and run in Supabase SQL editor
```

### 7.2 Rollback Plan

- Supabase keeps 7 days of daily backups
- If migration causes issues:
  1. Restore backup from Supabase dashboard
  2. Revert code to previous version
  3. Redeploy

### 7.3 Zero-Downtime Migrations

For critical tables, follow this order:
1. Add new columns as nullable (no downtime)
2. Deploy code that writes to new columns
3. Backfill old data
4. Add constraints (NOT NULL, etc.)
5. Deploy code that reads from new columns
6. Remove old columns

---

## 8. Rollback Procedure

### 8.1 Code Rollback

```bash
# Revert to previous deployment via Vercel dashboard
# Or:
git revert HEAD
git push origin main
# Vercel auto-deploys the revert
```

### 8.2 Database Rollback

1. Go to Supabase Dashboard → Database → Backups
2. Find backup from before migration
3. Click "Restore"
4. Verify data integrity

### 8.3 Feature Flags

For high-risk features, use feature flags:

```typescript
// If feature causes issues, disable without rollback
if (features.isEnabled('aiPlateScanner')) {
  // Show AI plate scanner
}
```

---

## 9. Monitoring & Alerts

### 9.1 Monitoring Setup

| Tool | What to Monitor | Alert Threshold |
|------|----------------|-----------------|
| Vercel Analytics | Page load times | > 3s |
| Sentry | Error rate | > 1% of sessions |
| Supabase Dashboard | Database size | > 400MB (free tier) |
| Supabase Dashboard | Connection count | > 400 (free tier limit) |
| Razorpay Dashboard | Payment failures | > 5% |
| OneSignal Dashboard | Notification delivery | < 90% |

### 9.2 Alert Configuration

```typescript
// Sentry alert rule
// Trigger when: Error rate > 1% for 5 minutes
// Action: Email developer, post to Slack
```

---

## 10. Mobile App Release

### 10.1 Android (Google Play Store)

#### Prerequisites

- Google Play Developer account ($25 one-time fee)
- App icon (512x512 PNG)
- Feature graphic (1024x500 PNG)
- Screenshots (min 2, max 8 per device type)
- App description (short + full)
- Privacy policy URL

#### Build Process

```bash
# Build web app
npm run build

# Sync to Capacitor
npm run mobile:sync

# Open Android Studio
npx cap open android

# In Android Studio:
# 1. Build → Generate Signed Bundle / APK
# 2. Select Android App Bundle (.aab)
# 3. Create or select keystore
# 4. Build release AAB

# Upload AAB to Google Play Console
```

#### Play Store Checklist

- [ ] App title (< 30 characters)
- [ ] Short description (< 80 characters)
- [ ] Full description (< 4000 characters)
- [ ] App icon (512x512)
- [ ] Feature graphic (1024x500)
- [ ] Screenshots (phone: 16:9 or 9:16, tablet: 16:9 or 9:16 if supporting)
- [ ] Privacy policy URL
- [ ] Select category: Health & Fitness
- [ ] Select tags
- [ ] Content rating questionnaire completed
- [ ] Target audience and content declared
- [ ] App content rated

### 10.2 iOS (App Store)

#### Prerequisites

- Apple Developer account ($99/year)
- macOS with Xcode
- App icon (1024x1024 PNG)
- Screenshots (iPhone: 6.7", 6.5", 5.5"; iPad: 12.9" if supporting)
- App description
- Privacy policy URL

#### Build Process

```bash
# Build web app
npm run build

# Sync to Capacitor
npm run mobile:sync

# Open Xcode
npx cap open ios

# In Xcode:
# 1. Select "Any iOS Device" as target
# 2. Product → Archive
# 3. Distribute App → App Store Connect

# Upload to App Store Connect via Xcode
```

#### App Store Checklist

- [ ] App name (< 30 characters)
- [ ] Subtitle (< 30 characters)
- [ ] Keywords (< 100 characters)
- [ ] Privacy policy URL
- [ ] Screenshots for all required sizes
- [ ] App preview video (optional)
- [ ] Category: Health & Fitness
- [ ] Age rating questionnaire
- [ ] In-app purchase declarations
- [ ] App Review Information (demo account, notes)

---

## 11. Release Schedule

| Version | Date | Features |
|---------|------|----------|
| v0.1.0 | Week 6 | Internal alpha (auth, onboarding, food logging) |
| v0.2.0 | Week 8 | Closed beta (workouts, water, weight) |
| v0.3.0 | Week 10 | Open beta (payments, Pro tier) |
| v1.0.0 | Week 12 | Public launch (all V1 features) |
| v1.1.0 | Week 14 | Bug fixes, performance improvements |
| v1.2.0 | Week 16 | Macro breakdown, progress charts |
| v2.0.0 | Week 24 | AI plate scanner, meal suggestions |

---

## 12. Post-Release

### 12.1 User Feedback Collection

- In-app feedback form (Settings → Send Feedback)
- App Store review monitoring
- Social media monitoring
- Support email

### 12.2 Analytics to Track

- Daily Active Users (DAU)
- Weekly Active Users (WAU)
- Monthly Active Users (MAU)
- Free-to-Pro conversion rate
- Churn rate (Pro users)
- Feature usage (which features are most used)
- Error rates
- Session duration

### 12.3 Iteration

- Weekly: Review analytics, prioritize fixes
- Bi-weekly: Release minor updates
- Monthly: Release feature updates
- Quarterly: Major version releases

---

*End of Deployment/Release Plan*
