# Account Setup Guide — physiq-ai

**Version:** 2.0
**Date:** 2026-06-26
**Status:** Active — Development & Testing Phase

---

## Overview

This guide walks you through creating all the accounts needed for physiq-ai. Do these in order — some services depend on others.

**Current phase:** Development & Testing (pre-launch)

**Skipped for now:** Domain, Google Play Console, Apple Developer Program — these are needed only when you're ready to launch publicly. I've marked them clearly so you can come back to them later.

**New Gmail account you created:** `yourname.physiqai@gmail.com` (use this everywhere below)

---

## Part 1: Core Infrastructure Accounts (DO THESE NOW)

### 1. Supabase (Database + Auth)

**Status:** ✅ NEEDED NOW
**Sign-up URL:** https://supabase.com/dashboard/signup → Click "Sign in with GitHub" (recommended) or use email

**What to use:**
- Sign in with GitHub (create GitHub account first if you don't have one)
- Or use your new Gmail: `yourname.physiqai@gmail.com`

**After sign-up, create a new project:**
- Project Name: `physiq-ai`
- Database Password: Generate a strong password (save this!)
- Region: Singapore (closest to India)
- Pricing Plan: Free

**Credentials to grab after setup:**
| Credential | Where to Find | Save As |
|------------|---------------|---------|
| Project URL | Dashboard → Project Settings → API → Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| Anon Public Key | Dashboard → Project Settings → API → Project API keys → `anon` `public` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Service Role Key | Dashboard → Project Settings → API → Project API keys → `service_role` `secret` | `SUPABASE_SERVICE_ROLE_KEY` |
| JWT Settings | Dashboard → Project Settings → API → JWT Settings → JWT secret | `SUPABASE_JWT_SECRET` |
| Database Password | You set this during project creation | `SUPABASE_DB_PASSWORD` |

**Free tier limits:**
- 500MB database
- 2GB bandwidth
- 50,000 auth users
- 500K edge function invocations
- 7-day backups

**Time to set up:** 10 minutes

---

### 2. GitHub (Code Repository + CI/CD)

**Status:** ✅ NEEDED NOW
**Sign-up URL:** https://github.com/signup

**What to use:**
- Username: `physiq-ai` (or `yourname-physiqai` if taken)
- Email: `yourname.physiqai@gmail.com`
- Password: Strong, unique password

**After sign-up:**
- Verify email
- Create a new repository: `physiq-ai`
- Set to **Private**
- Do NOT initialize with README (we'll push our code)

**Credentials to grab:**
| Credential | Where | Save As |
|------------|-------|---------|
| GitHub Username | Profile | `GITHUB_USERNAME` |
| Personal Access Token | Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new | `GITHUB_TOKEN` |

**Time to set up:** 5 minutes

---

### 3. Vercel (Hosting)

**Status:** ✅ NEEDED NOW
**Sign-up URL:** https://vercel.com/signup

**What to use:**
- Sign in with GitHub (recommended — connects to your repo automatically)
- Or use email: `yourname.physiqai@gmail.com`

**After sign-up:**
- Click "Add New" → "Project"
- Import your GitHub repository `physiq-ai`
- Framework preset: Next.js
- Build Command: `npm run build` (auto-detected)
- Output Directory: `.next` (auto-detected)

**Environment variables to add in Vercel:**
Add these in the Vercel dashboard after your first deploy (Settings → Environment Variables):

| Variable | Value | Environments |
|----------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase | All |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase | All |
| `SUPABASE_SERVICE_ROLE_KEY` | From Supabase | Production only |
| `SUPABASE_JWT_SECRET` | From Supabase | Production only |
| `RAZORPAY_KEY_ID` | From Razorpay (later) | All |
| `RAZORPAY_KEY_SECRET` | From Razorpay (later) | Production only |
| `RAZORPAY_WEBHOOK_SECRET` | From Razorpay (later) | Production only |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | From Razorpay (later) | All |
| `ONESIGNAL_APP_ID` | From OneSignal (later) | All |
| `ONESIGNAL_REST_API_KEY` | From OneSignal (later) | Production only |
| `NEXT_PUBLIC_APP_URL` | https://your-project.vercel.app | Production |

**Free tier limits:**
- 100GB bandwidth/month
- 6,000 build minutes/month
- 1M serverless function invocations/month
- 10-second function timeout (Hobby plan)

**Time to set up:** 10 minutes (after GitHub repo is ready)

---

### 4. Razorpay (Payments)

**Status:** ✅ NEEDED NOW (for payment integration testing)
**Sign-up URL:** https://dashboard.razorpay.com/signup

**What to use:**
- Email: `yourname.physiqai@gmail.com`
- Phone: Your Indian mobile number
- Password: Strong, unique

**KYC Requirements (mandatory for India):**
- PAN card (yours or your business)
- Aadhaar card (for identity verification)
- Bank account details (for settlements)
- GST number (optional for now — you can operate without it initially, but you'll need it later)

**After sign-up:**
1. Complete KYC verification (takes 2-3 business days)
2. Go to Settings → API Keys → Generate Key
3. Go to Settings → Webhooks → Add Webhook

**Webhook Configuration:**
- URL: `https://your-project.vercel.app/api/webhooks/razorpay` (use your Vercel preview URL for testing)
- Events to subscribe: `payment.captured`, `payment.failed`, `subscription.charged`, `subscription.cancelled`
- Secret: Generate and save this

**Credentials to grab:**
| Credential | Where | Save As |
|------------|-------|---------|
| Key ID | Settings → API Keys → Key ID | `RAZORPAY_KEY_ID` |
| Key Secret | Settings → API Keys → Key Secret (shown once!) | `RAZORPAY_KEY_SECRET` |
| Webhook Secret | Settings → Webhooks → Secret | `RAZORPAY_WEBHOOK_SECRET` |

**Test card details (for development):**
- Card: `4111 1111 1111 1111`
- UPI: `success@razorpay`
- Expiry: Any future date
- CVV: Any 3 digits

**Fees:** 2% per transaction (₹3.98 on ₹199)

**Time to set up:** 30 minutes + 2-3 days for KYC approval

---

### 5. OneSignal (Push Notifications)

**Status:** ✅ NEEDED NOW (for web push notifications)
**Sign-up URL:** https://onesignal.com/users/sign_up

**What to use:**
- Email: `yourname.physiqai@gmail.com`
- Password: Strong, unique
- Or sign in with Google

**After sign-up:**
1. Click "Add App"
2. App Name: `physiq-ai`
3. Platform: Web → Configure
4. Site Name: `physiq-ai`
5. Site URL: `https://your-project.vercel.app`
6. Enable "Auto-prompt" and "Bell icon"

**For Android (later — skip for now):**
- Add Android platform
- Upload Firebase Server Key (from Firebase Console)

**For iOS (later — skip for now):**
- Add iOS platform
- Upload APNs Auth Key (from Apple Developer Portal)

**Credentials to grab:**
| Credential | Where | Save As |
|------------|-------|---------|
| App ID | Settings → Keys & IDs → OneSignal App ID | `ONESIGNAL_APP_ID` |
| REST API Key | Settings → Keys & IDs → REST API Key | `ONESIGNAL_REST_API_KEY` |

**Free tier limits:**
- Unlimited notifications
- 10,000 subscribers
- 1 app per platform
- Basic analytics

**Time to set up:** 15 minutes

---

### 6. Firebase (Required for Android Push Notifications)

**Status:** ⏳ NEEDED LATER (only when you build the Android app)
**Sign-up URL:** https://firebase.google.com/ → Get started

**What to use:**
- Sign in with Google (use `yourname.physiqai@gmail.com`)
- Create project: `physiq-ai`
- Enable Google Analytics (optional, but recommended)
- Country: India

**After setup, get Server Key for OneSignal:**
1. Project Settings → Cloud Messaging
2. Copy "Server Key"
3. Paste into OneSignal Android platform setup

**Time to set up:** 10 minutes

---

### 7. Google Play Console (Android App Publishing)

**Status:** ⏳ NEEDED LATER — when you're ready to launch the Android app publicly
**Sign-up URL:** https://play.google.com/console/signup

**What to use:**
- Account type: **Individual** (you're a solo developer)
- Developer account name: `physiq-ai` or your name
- Email: `yourname.physiqai@gmail.com`
- Phone: Your Indian mobile

**One-time fee:** $25 USD (≈ ₹2,100) — paid via credit/debit card

**After sign-up:**
1. Complete identity verification (may take up to 48 hours)
2. Create app: physiq-ai
3. Fill in app details (see Part 4 below)

**Time to set up:** 30 minutes + verification time

---

### 8. Apple Developer Program (iOS App Publishing)

**Status:** ⏳ NEEDED LATER — when you're ready to launch the iOS app publicly
**Sign-up URL:** https://developer.apple.com/programs/

**What to use:**
- Account type: **Individual**
- Legal Entity Name: Your full name
- Email: `yourname.physiqai@gmail.com`

**Annual fee:** $99 USD (≈ ₹8,300) — paid via credit/debit card

**After sign-up:**
1. Complete enrollment (may take up to 48 hours)
2. Download Xcode on macOS (required for builds)

**Note:** You need a Mac for iOS development. If you don't have one, skip iOS for V1 and focus on Android + Web.

**Time to set up:** 30 minutes + verification time

---

## Part 2: Domain & DNS (NEEDED LATER — at Launch)

### 9. Domain Registrar

**Status:** ⏳ NEEDED LATER — when you want a custom domain (physiqai.com etc.)
**Recommended:** Cloudflare Registrar (cheapest, no markup)
**Sign-up URL:** https://www.cloudflare.com/

**What to use:**
- Email: `yourname.physiqai@gmail.com`
- Password: Strong, unique

**Domain to buy:** `physiqai.com` or `physiq-ai.com` or `physiq.in`
- `.com` domains: ~$9/year (₹750)
- `.in` domains: ~$8/year (₹650)

**After purchase:**
- Set nameservers to Vercel (if using Vercel for DNS)
- Or use Cloudflare DNS (free)

**Time to set up:** 15 minutes

---

## Part 3: Social Media Accounts

### Priority Order for Indian Fitness App

| Priority | Platform | Why |
|----------|----------|-----|
| 1 | Instagram | #1 platform for fitness content in India |
| 2 | Twitter/X | Build in public, engage with fitness community |
| 3 | YouTube | Long-form content, tutorials, calorie breakdowns |
| 4 | LinkedIn | Professional credibility, B2B partnerships |
| 5 | Threads | Growing Indian audience, easy cross-post from Instagram |
| 6 | Discord | Community building (later, after you have users) |

---

### Instagram

**Account Type:** Business Account (gives you analytics)

**Handle:** `@physiq.ai` (or `@physiqai_fitness` if taken)

**Name:** physiq-ai

**Bio:**
```
🏋️ Your Personal Trainer That Understands Indian Food
🍛 300+ Regional Indian Dishes Tracked
💪 Personalized Workouts | ₹199/month
📱 Download Now 👇
[Link to app]
```

**Profile Picture:** Your app logo (or a simple icon with emerald green background)

**Content Strategy (first 30 posts):**
- Post 1: "We built a fitness app that understands poha, rajma chawal, and Andhra thali. Here's why."
- Posts 2-10: Calorie breakdowns of popular Indian dishes ("Did you know 1 plate of biryani has 650 calories?")
- Posts 11-20: Quick workout tips (bodyweight exercises)
- Posts 21-30: Behind the scenes of building physiq-ai

**Posting frequency:** 1-2 posts/day for first month

---

### Twitter/X

**Handle:** `@physiq_ai` (or `@physiqai` if taken)

**Name:** physiq-ai

**Bio:**
```
Building a personal trainer that understands Indian food 🍛
₹199/month | Works offline | No ads | No data selling
Currently building in public — follow along 👇
```

**Pinned Tweet:**
```
I'm building a fitness app that actually understands Indian food.

No more searching for "chicken breast" and hoping for the best.

300+ Indian dishes. Regional names included.
Personalized workouts. ₹199/month.

Here's what I've learned so far 🧵
```

**Content Strategy:**
- Daily: One calorie fact about an Indian food
- Weekly: Thread about building the app ("Building in public")
- Engage: Reply to Indian fitness accounts, comment on their posts

**Posting frequency:** 2-3 tweets/day

---

### YouTube

**Channel Name:** physiq-ai

**Channel Description:**
```
physiq-ai is a fitness app built for India. We understand regional Indian cuisine — from poha to paneer butter masala — and provide personalized workout plans at ₹199/month.

Subscribe for:
- Calorie breakdowns of your favorite Indian dishes
- Quick home workout tutorials
- Updates on building a fitness app for India
```

**First 5 Videos:**
1. "How Many Calories in Your Favorite Indian Dish?" (compilation)
2. "I Built a Fitness App That Understands Indian Food — Here's Why"
3. "10 Minute Home Workout — No Equipment Needed"
4. "Calorie Breakdown: Andhra Thali vs North Indian Thali"
5. "Building physiq-ai in Public — Month 1 Update"

**Posting frequency:** 1-2 videos/week

---

### LinkedIn

**Profile:** Your personal profile (not a company page — you're a solo founder)

**Headline:**
```
Founder @ physiq-ai | Building a Personal Trainer That Understands Indian Food | ₹199/month
```

**About Section:**
```
I'm building physiq-ai — a fitness app that finally understands Indian food.

Most fitness apps fail in India because they don't know what poha, rajma chawal, or bisibelebath is. I'm fixing that.

physiq-ai comes with:
→ 300+ Indian dishes in the database
→ Personalized workout plans
→ Water and weight tracking
→ All for ₹199/month (the price of a single fast-food meal)

Currently building in public. Follow along for the journey.
```

**Content Strategy:**
- Weekly: Post about building the app, lessons learned
- Engage: Comment on posts by Indian fitness founders, VCs, health-tech people

---

### Threads

**Handle:** Same as Instagram: `@physiq.ai`

**Bio:** Same as Instagram

**Strategy:** Cross-post your Instagram content. Threads is growing in India and integrates with Instagram.

---

## Part 4: App Store Metadata

### Google Play Store

**App Name:** physiq-ai: Personal Trainer

**Short Description (80 chars):**
```
Your personal trainer that understands Indian food. ₹199/month.
```

**Full Description (4000 chars max):**
```
physiq-ai is a personal trainer in your pocket — built specifically for India.

Unlike other fitness apps that don't know what poha or rajma chawal is, physiq-ai comes with a database of 300+ Indian dishes including regional favorites from across the country.

WHAT YOU GET (FREE):
✓ Log meals from 300+ Indian foods
✓ Track daily calories
✓ 4-week beginner workout plan
✓ Water intake tracking
✓ Weight logging
✓ Streak tracking

UNLOCK PRO (₹199/month):
✓ Full macro breakdown (protein, carbs, fat)
✓ Personalized adaptive workout plans
✓ Progress charts and insights
✓ Weekly check-in feedback
✓ Smart hydration target
✓ Data export

WHY physiq-ai?
• Works offline — no internet needed for core features
• No ads, ever
• Your data stays on your device
• Priced for India — ₹199/month (the price of one fast-food meal)

Download physiq-ai today and start your fitness journey.
```

**Category:** Health & Fitness

**Tags:** fitness, workout, nutrition, calorie counter, Indian food, weight loss, muscle building

**Screenshots needed:**
- Phone: 1080x1920px (min 2, max 8)
- Feature graphic: 1024x500px

---

### Apple App Store

**App Name:** physiq-ai — Personal Trainer

**Subtitle:** Fitness that gets Indian food

**Description:** Same as Google Play (adjust formatting)

**Keywords (100 chars max):** fitness,workout,nutrition,calorie,Indian,weight,loss,muscle,training,health

**Category:** Health & Fitness

**Screenshots:**
- iPhone: 1170x2532px (6.7"), 1170x2532px (6.5"), 1284x2778px (5.5")
- iPad: 2048x2732px (12.9") — only if supporting iPad

---

## Part 5: Setup Checklist (Do in Order)

### Day 1: Core Development Accounts (DO NOW)

- [ ] Create GitHub account
- [ ] Create Supabase account + project
- [ ] Save Supabase credentials
- [ ] Create Vercel account
- [ ] Connect GitHub repo to Vercel
- [ ] Deploy a test "Hello World" to verify pipeline works

### Day 2: Payments & Notifications (DO NOW)

- [ ] Create Razorpay account
- [ ] Submit KYC documents
- [ ] Wait for approval (2-3 days)
- [ ] Generate API keys
- [ ] Set up webhook
- [ ] Create OneSignal account
- [ ] Configure OneSignal web platform

### Day 3: Social Media (DO NOW — start building audience)

- [ ] Create Instagram account
- [ ] Create Twitter/X account
- [ ] Create YouTube channel
- [ ] Update LinkedIn profile
- [ ] Create Threads account
- [ ] Design profile pictures (use Canva — free)
- [ ] Write bio for all platforms
- [ ] Post first piece of content on each platform

### Day 4: App Stores (DO LATER — when ready to launch)

- [ ] Register for Google Play Console ($25) — ⏳ LATER
- [ ] Register for Apple Developer Program ($99) — ⏳ LATER (only if you have a Mac)
- [ ] Create Firebase project — ⏳ LATER (only for Android push)
- [ ] Prepare app metadata (descriptions, screenshots) — ⏳ LATER

### Day 5: Domain & Branding (DO LATER — at launch)

- [ ] Create Cloudflare account — ⏳ LATER
- [ ] Purchase domain (physiqai.com or similar) — ⏳ LATER
- [ ] Configure DNS — ⏳ LATER

---

## Part 6: Credential Summary

Save all of these in a secure password manager (Bitwarden — free):

| Service | Credential | Variable Name |
|---------|-----------|---------------|
| Supabase | Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| Supabase | Anon Key | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Supabase | Service Role Key | `SUPABASE_SERVICE_ROLE_KEY` |
| Supabase | JWT Secret | `SUPABASE_JWT_SECRET` |
| Supabase | DB Password | `SUPABASE_DB_PASSWORD` |
| Razorpay | Key ID | `RAZORPAY_KEY_ID` |
| Razorpay | Key Secret | `RAZORPAY_KEY_SECRET` |
| Razorpay | Webhook Secret | `RAZORPAY_WEBHOOK_SECRET` |
| OneSignal | App ID | `ONESIGNAL_APP_ID` |
| OneSignal | REST API Key | `ONESIGNAL_REST_API_KEY` |
| Firebase | Server Key | `FIREBASE_SERVER_KEY` |
| GitHub | Personal Access Token | `GITHUB_TOKEN` |
| Vercel | Deploy Hook URL | `VERCEL_DEPLOY_HOOK` |

---

## Part 7: Cost Summary

### Development Phase (Now)

| Service | Cost | Frequency |
|---------|------|-----------|
| Supabase | ₹0 | Free tier |
| Vercel | ₹0 | Free tier |
| Razorpay | ₹0 | 2% per transaction (no fees until you charge) |
| OneSignal | ₹0 | Free tier |
| GitHub | ₹0 | Free tier |
| **Total (Development)** | **₹0** | |

### Launch Phase (Later — skip for now)

| Service | Cost | Frequency |
|---------|------|-----------|
| Google Play Console | ₹2,100 | One-time |
| Apple Developer | ₹8,300 | Annual |
| Domain (.com) | ₹750 | Annual |
| Firebase | ₹0 | Free tier |
| **Total (Launch)** | **~₹11,150** | |

### Monthly Costs (When You Start Earning)

| Service | Cost | Notes |
|---------|------|-------|
| Supabase | ₹0 | Free until 500MB / 2GB bandwidth |
| Vercel | ₹0 | Free until 100GB bandwidth |
| Razorpay | 2% per transaction | ₹3.98 on each ₹199 subscription |
| OneSignal | ₹0 | Free until 10,000 subscribers |
| **Monthly at 100 Pro users** | **~₹800** | Mostly Razorpay fees |
| **Monthly at 500 Pro users** | **~₹4,000** | Mostly Razorpay fees |
| **Monthly at 1,000 Pro users** | **~₹10,000** | May need Supabase Pro (₹1,900/mo) |

### Revenue vs Cost Breakdown

| Pro Users | MRR | Costs | Profit |
|-----------|-----|-------|--------|
| 50 | ₹9,950 | ₹600 | ₹9,350 (94% margin) |
| 100 | ₹19,900 | ₹800 | ₹19,100 (96% margin) |
| 500 | ₹99,500 | ₹4,000 | ₹95,500 (96% margin) |
| 1,000 | ₹1,99,000 | ₹10,000 | ₹1,89,000 (95% margin) |

---

## Part 8: What to Skip and When to Come Back

| Platform | Skip Until | Reason |
|----------|-----------|--------|
| Google Play Console | App is ready to publish | Need app screenshots, descriptions, AAB build |
| Apple Developer | App is ready to publish + you have a Mac | Need Xcode, app screenshots, descriptions |
| Domain | Before public launch | Need DNS setup, app linked to domain |
| Firebase | Before Android push notifications | Only needed for FCM |
| Firebase (iOS) | Before iOS push notifications | Only needed for APNs |

### When to Set Up Google Play Console

Come back to this when:
- Your web app is working and tested
- You've built the Android app via Capacitor
- You have app screenshots (1080x1920px)
- You have a feature graphic (1024x500px)
- You've written the store description
- You're ready to charge users (Razorpay KYC approved)

### When to Set Up Apple Developer

Come back to this when:
- You have a Mac
- You've built the iOS app via Capacitor
- You have iPhone screenshots (1170x2532px)
- You're willing to pay $99/year
- You're ready to charge users

---

*End of Account Setup Guide — v2.0 (Development Phase)*
