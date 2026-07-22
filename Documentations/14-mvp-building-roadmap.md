# MVP Building Roadmap — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Goal:** Build and deploy a working MVP in 6 weeks
**Pace:** Medium-fast (2-3 hours/day, 6 days/week)

---

## Overview

This roadmap breaks your MVP into 6 weeks of concrete, daily tasks. Each task is specific enough that you know exactly what to do when you sit down to work. No ambiguity.

**Your tech stack:**
- Frontend: Next.js 14 (App Router) + Tailwind CSS + shadcn/ui
- Backend: Next.js API routes
- Database: Supabase (PostgreSQL)
- Auth: Supabase Auth
- Hosting: Vercel
- Payments: Razorpay
- Push notifications: OneSignal

**What "MVP done" means:**
- User can sign up, complete onboarding, log meals, see calories
- User can view and complete workouts
- User can log water and weight
- Pro tier unlocks macro breakdown and personalized plans
- Payments work (Razorpay integration)
- Deployed to production with real users

---

## Week 0: Project Setup (Before you write any code)

### Day 1: Initialize Project (2 hours)

**Step 1: Create Next.js project**
```bash
npx create-next-app@latest physiq-ai --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd physiq-ai
```

**Step 2: Install dependencies**
```bash
npm install @supabase/supabase-js @supabase/ssr
npm install drizzle-orm postgres
npm install zod react-hook-form @hookform/resolvers
npm install clsx tailwind-merge lucide-react
npm install date-fns
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-progress @radix-ui/react-tabs @radix-ui/react-toast
npm install class-variance-authority
```

**Step 3: Initialize shadcn/ui**
```bash
npx shadcn-ui@latest init
```
When prompted:
- Style: Default
- Base color: Gray
- CSS variables: Yes

**Step 4: Add shadcn components you'll need**
```bash
npx shadcn-ui@latest add button card input label form dialog dropdown-menu progress tabs toast avatar badge separator skeleton
```

**Step 5: Set up folder structure**
```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx
│   │   ├── log-meal/page.tsx
│   │   ├── log-workout/page.tsx
│   │   ├── log-water/page.tsx
│   │   ├── log-weight/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── paywall/page.tsx
│   │   └── settings/page.tsx
│   ├── onboarding/page.tsx
│   ├── api/
│   │   ├── auth/[...supabase]/route.ts
│   │   ├── meals/route.ts
│   │   ├── meals/[id]/route.ts
│   │   ├── foods/search/route.ts
│   │   ├── workouts/plan/route.ts
│   │   ├── workouts/[id]/complete/route.ts
│   │   ├── water/route.ts
│   │   ├── weight/route.ts
│   │   ├── subscription/status/route.ts
│   │   ├── subscription/checkout/route.ts
│   │   ├── subscription/verify/route.ts
│   │   ├── subscription/cancel/route.ts
│   │   └── webhooks/razorpay/route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/           (shadcn components)
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── bottom-nav.tsx
│   │   └── sidebar.tsx
│   ├── dashboard/
│   │   ├── calorie-ring.tsx
│   │   ├── quick-log.tsx
│   │   ├── streak-counter.tsx
│   │   ├── workout-card.tsx
│   │   ├── water-widget.tsx
│   │   └── recent-meals.tsx
│   ├── meals/
│   │   ├── food-search.tsx
│   │   ├── serving-selector.tsx
│   │   ├── meal-summary.tsx
│   │   └── meal-history.tsx
│   ├── onboarding/
│   │   ├── step-basic-info.tsx
│   │   ├── step-goals.tsx
│   │   ├── step-fitness-level.tsx
│   │   └── step-preview.tsx
│   └── providers/
│       ├── supabase-provider.tsx
│       └── toast-provider.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── utils/
│   │   ├── cn.ts
│   │   ├── calories.ts
│   │   ├── water.ts
│   │   ├── date.ts
│   │   └── validation.ts
│   ├── constants/
│   │   ├── food-data.ts
│   │   ├── exercise-data.ts
│   │   └── config.ts
│   ├── hooks/
│   │   ├── useUser.ts
│   │   ├── useMeals.ts
│   │   ├── useWater.ts
│   │   ├── useWeight.ts
│   │   └── useWorkout.ts
│   └── types/
│       ├── database.ts
│       ├── meal.ts
│       ├── workout.ts
│       └── user.ts
├── middleware.ts
└── .env.local
```

**Step 6: Create .env.local**
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Step 7: Push to GitHub**
```bash
git init
git add .
git commit -m "Initial project setup"
git remote add origin https://github.com/YOUR_USERNAME/physiq-ai.git
git push -u origin main
```

**Step 8: Deploy to Vercel**
- Go to vercel.com → Import GitHub repo
- Framework: Next.js
- Add environment variables
- Deploy

**End of Day 1:** You have a live Next.js app at `your-project.vercel.app`

---

### Day 2: Supabase Setup + Auth (3 hours)

**Step 1: Set up Supabase client**

Create `src/lib/supabase/client.ts`:
```typescript
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

Create `src/lib/supabase/server.ts`:
```typescript
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

export function createClient() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          try { cookieStore.set({ name, value, ...options }) } catch (error) {}
        },
        remove(name: string, options: CookieOptions) {
          try { cookieStore.set({ name, value: '', ...options }) } catch (error) {}
        },
      },
    }
  )
}
```

Create `src/lib/supabase/middleware.ts`:
```typescript
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } })
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return request.cookies.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )
  await supabase.auth.getUser()
  return response
}
```

Create `src/middleware.ts`:
```typescript
import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).)*'],
}
```

**Step 2: Create auth API route**

Create `src/app/api/auth/[...supabase]/route.ts`:
```typescript
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }
  return NextResponse.redirect(`${origin}/auth/login`)
}
```

**Step 3: Create auth pages**

Create `src/app/(auth)/login/page.tsx`:
- Email/password form
- "Sign in" button
- "Forgot password?" link
- "Don't have an account? Sign up" link
- Use Supabase signInWithPassword

Create `src/app/(auth)/signup/page.tsx`:
- Email/password form
- "Create account" button
- "Already have an account? Sign in" link
- Use Supabase signUp

Create `src/app/(auth)/layout.tsx`:
- Centered layout with logo
- Redirect to dashboard if already logged in

**Step 4: Create auth layout**

Create `src/app/(dashboard)/layout.tsx`:
- Check if user is logged in (redirect to /login if not)
- Include bottom navigation
- Include header

**Step 5: Create bottom navigation**

Create `src/components/layout/bottom-nav.tsx`:
- 4 tabs: Home (dashboard), Log Meal, Workout, Profile
- Use lucide-react icons
- Active state highlighting in emerald green
- Fixed to bottom on mobile

**Step 6: Test auth flow**
- Sign up with a test email
- Check Supabase dashboard → new user created
- Sign out
- Sign in
- Verify redirect to dashboard

**End of Day 2:** Users can sign up and sign in

---

### Day 3: Database Schema + Seed Data (2 hours)

**Step 1: Run SQL in Supabase SQL Editor**

Go to Supabase Dashboard → SQL Editor → New Query

Paste and run the full schema from `05-database-schema.md` (the SQL CREATE TABLE statements)

**Step 2: Enable RLS on all tables**

Run the ALTER TABLE ... ENABLE ROW LEVEL SECURITY statements

**Step 3: Create RLS policies**

Run the CREATE POLICY statements for each table

**Step 4: Seed food data**

Create `src/lib/constants/food-data.ts` with 50 common Indian foods:

```typescript
export const FOOD_SEED_DATA = [
  { english_name: 'Poha', regional_aliases: ['पोहा', 'Aval upma', 'Atukula upma'], base_serving_unit: 'plate', serving_size_g: 150, calories: 270, protein: 4.5, carbs: 45, fat: 8, fiber: 2, category: 'breakfast' },
  { english_name: 'Plain Rice', regional_aliases: ['चावल', 'Annam', 'Choru'], base_serving_unit: 'cup', serving_size_g: 150, calories: 206, protein: 4.3, carbs: 45, fat: 0.4, fiber: 0.6, category: 'main' },
  { english_name: 'Dal (Toor)', regional_aliases: ['तूर दाल', 'Kandi pappu'], base_serving_unit: 'cup', serving_size_g: 100, calories: 116, protein: 7.7, carbs: 19, fat: 1.5, fiber: 3.2, category: 'main' },
  { english_name: 'Chapati', regional_aliases: ['रोटी', 'Phulka'], base_serving_unit: 'piece', serving_size_g: 40, calories: 120, protein: 3.3, carbs: 18, fat: 3.5, fiber: 2.7, category: 'main' },
  { english_name: 'Curd', regional_aliases: ['दही', 'Thayir'], base_serving_unit: 'cup', serving_size_g: 100, calories: 98, protein: 3.5, carbs: 4.5, fat: 5, fiber: 0, category: 'side' },
  { english_name: 'Chicken Curry', regional_aliases: ['चिकन करी', 'Kodi kura'], base_serving_unit: 'cup', serving_size_g: 150, calories: 260, protein: 25, carbs: 8, fat: 15, fiber: 2, category: 'main' },
  { english_name: 'Egg (Boiled)', regional_aliases: ['अंडा', 'Guddu'], base_serving_unit: 'piece', serving_size_g: 50, calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3, fiber: 0, category: 'snack' },
  { english_name: 'Upma', regional_aliases: ['उपमा', 'Sev'], base_serving_unit: 'plate', serving_size_g: 150, calories: 230, protein: 5, carbs: 35, fat: 7, fiber: 2.5, category: 'breakfast' },
  { english_name: 'Sambar', regional_aliases: ['सांभर', 'Pappu charu'], base_serving_unit: 'cup', serving_size_g: 150, calories: 100, protein: 5, carbs: 15, fat: 3, fiber: 4, category: 'side' },
  { english_name: 'Sabzi (Mixed Veg)', regional_aliases: ['सब्जी', 'Kura'], base_serving_unit: 'cup', serving_size_g: 100, calories: 90, protein: 3, carbs: 12, fat: 4, fiber: 3.5, category: 'main' },
  // ... add 40 more foods
]
```

**Step 5: Create seed script**

Create `src/lib/seed.ts`:
```typescript
import { createClient } from '@supabase/supabase-js'
import { FOOD_SEED_DATA } from './constants/food-data'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function seed() {
  const { error } = await supabase.from('food_dictionary').insert(FOOD_SEED_DATA)
  if (error) console.error(error)
  else console.log('Food data seeded!')
}

seed()
```

**Step 6: Seed exercise data**

Create `src/lib/constants/exercise-data.ts` with 20 exercises and seed them similarly.

**Step 7: Test queries**
- Run `SELECT * FROM food_dictionary` in Supabase SQL Editor
- Verify data is there

**End of Day 3:** Database is ready with food and exercise data

---

### Day 4: Onboarding Flow (3 hours)

**Step 1: Create onboarding page layout**

Create `src/app/onboarding/page.tsx`:
- Multi-step form (4 steps)
- Progress indicator (4 dots at top)
- "Next" and "Back" buttons
- Store form data in React state or localStorage

**Step 2: Create Step 1 — Basic Info**

Create `src/components/onboarding/step-basic-info.tsx`:
- Name (text input)
- Age (number input, 18-80)
- Gender (select: Male / Female / Other)
- Current weight in kg (number input)
- Height in cm (number input)

**Step 3: Create Step 2 — Goals**

Create `src/components/onboarding/step-goals.tsx`:
- Primary goal (select: Lose fat / Build muscle / Stay healthy)
- Activity level (select: Sedentary / Light / Moderate / Active / Very active)
- Dietary preference (select: Veg / Non-veg / Vegan / Eggetarian)

**Step 4: Create Step 3 — Fitness Level**

Create `src/components/onboarding/step-fitness-level.tsx`:
- Experience level (select: Beginner / Intermediate / Advanced)
- Days per week available (select: 1-7)
- Time per session (select: 15 / 30 / 45 / 60 min)
- Equipment access (select: None / Dumbbells / Full gym)

**Step 5: Create Step 4 — Preview**

Create `src/components/onboarding/step-preview.tsx`:
- Calculate BMR using Mifflin-St Jeor equation
- Calculate TDEE (BMR × activity multiplier)
- Calculate calorie target (TDEE ± goal adjustment)
- Display: "Your daily calorie target: X kcal"
- Display: "Recommended protein: Xg"
- Display: "Workout plan: X days/week"
- Button: "Start My Journey"

**Step 6: Save profile to database**

On "Start My Journey":
- Insert into `user_profiles` table
- Update `users` table: `onboarding_completed = true`
- Redirect to dashboard

**Step 7: Create utility functions**

Create `src/lib/utils/calories.ts`:
```typescript
export function calculateBMR(weight: number, height: number, age: number, gender: string): number {
  if (gender === 'male') {
    return (10 * weight) + (6.25 * height) - (5 * age) + 5
  }
  return (10 * weight) + (6.25 * height) - (5 * age) - 161
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  }
  return Math.round(bmr * (multipliers[activityLevel] || 1.2))
}

export function calculateCalorieTarget(tdee: number, goal: string): number {
  const adjustments: Record<string, number> = {
    lose_fat: -500,
    build_muscle: 300,
    stay_healthy: 0,
  }
  return Math.round(tdee + (adjustments[goal] || 0))
}

export function calculateWaterTarget(weight: number, activityLevel: string): number {
  const base = weight * 35
  const bonuses: Record<string, number> = {
    sedentary: 0,
    light: 200,
    moderate: 350,
    active: 500,
    very_active: 700,
  }
  return Math.round(base + (bonuses[activityLevel] || 0))
}
```

**Step 8: Test onboarding**
- Sign up → should redirect to onboarding
- Complete all 4 steps
- Check database: user_profiles row created
- Should redirect to dashboard

**End of Day 4:** Users can complete onboarding and get personalized targets

---

### Day 5: Dashboard + Calorie Ring (3 hours)

**Step 1: Create dashboard page**

Create `src/app/(dashboard)/dashboard/page.tsx`:
- Fetch user profile (calorie target)
- Fetch today's meals (total calories)
- Fetch today's water
- Fetch current streak
- Render dashboard components

**Step 2: Create Calorie Ring component**

Create `src/components/dashboard/calorie-ring.tsx`:
- SVG circular progress ring
- Emerald green fill based on calories consumed / target
- Center text: "1,450 / 2,200"
- Below: "750 remaining"
- Animate on load

**Step 3: Create Quick Log component**

Create `src/components/dashboard/quick-log.tsx`:
- 3 buttons: "Log Meal", "Log Water", "Log Weight"
- Each button has an icon (lucide-react)
- Click navigates to respective page

**Step 4: Create Streak Counter**

Create `src/components/dashboard/streak-counter.tsx`:
- Show fire emoji + "X day streak"
- Calculate streak from meal_logs (consecutive days with at least 1 meal)

**Step 5: Create Water Widget**

Create `src/components/dashboard/water-widget.tsx`:
- Show current water total / target
- Progress bar (emerald green)
- "+250ml" button
- On click: POST to /api/water, update local state

**Step 6: Create Workout Card**

Create `src/components/dashboard/workout-card.tsx`:
- Show "Today's Workout"
- Show workout name and exercises
- "Start Workout" button
- If completed: show checkmark + "Completed"

**Step 7: Create Recent Meals**

Create `src/components/dashboard/recent-meals.tsx`:
- Show last 3 logged meals
- Each shows: food name, calories, time
- "See all" link to meal history

**Step 8: Assemble dashboard**

Put all components together in dashboard page with proper layout:
- Top: Greeting + streak
- Center: Calorie ring (large)
- Below: Quick log buttons
- Below: Water widget + Workout card
- Below: Recent meals

**End of Day 5:** Dashboard shows user's daily status with calorie ring

---

### Day 6: Food Logging (3 hours)

**Step 1: Create food search API**

Create `src/app/api/foods/search/route.ts`:
- Query param: `q` (search term)
- Search `food_dictionary` using `ilike` on `english_name` and `regional_aliases`
- Return top 20 results

**Step 2: Create Log Meal page**

Create `src/app/(dashboard)/log-meal/page.tsx`:
- Meal type selector (Breakfast / Lunch / Dinner / Snack)
- Search bar with debounce (300ms)
- Results list with food name + calories per serving
- On tap: serving size selector
- "Add to meal" button
- Current meal summary at bottom
- "Save Meal" button

**Step 3: Create Food Search component**

Create `src/components/meals/food-search.tsx`:
- Search input with icon
- Loading skeleton while searching
- Results list (scrollable)
- Each result: food name, calories per serving, category
- Empty state: "No results found. Try a different spelling."

**Step 4: Create Serving Selector**

Create `src/components/meals/serving-selector.tsx`:
- Show serving options (small plate, plate, large plate, 100g, etc.)
- Quantity selector (1-10, +/- buttons)
- Show calculated calories for selected serving
- "Add to Meal" button

**Step 5: Create Meal Summary**

Create `src/components/meals/meal-summary.tsx`:
- List of added items with name, serving, calories
- Total calories at bottom
- "Remove" button per item
- "Save Meal" button

**Step 6: Create meal log API**

Create `src/app/api/meals/route.ts`:
- POST: Create meal_log + meal_log_items
- GET: Get meals for a date (query param: ?date=YYYY-MM-DD)
- Calculate totals (sum of calories, protein, carbs, fat)

**Step 7: Create delete meal API**

Create `src/app/api/meals/[id]/route.ts`:
- DELETE: Delete meal_log and associated items

**Step 8: Test food logging**
- Search for "poha" → should find it
- Select serving → add to meal
- Save meal → check database
- Dashboard should update with new calorie total

**End of Day 6:** Users can search, log, and save meals

---

## Week 2: Core Features

### Day 7: Water + Weight Logging (2 hours)

**Step 1: Create water log API**

Create `src/app/api/water/route.ts`:
- POST: Log water intake (amount_ml)
- GET: Get water logs for today

**Step 2: Create Log Water page**

Create `src/app/(dashboard)/log-water/page.tsx`:
- Current total display (large)
- Progress bar toward target
- Quick add buttons: +250ml, +500ml, +750ml, +1000ml
- Custom amount input
- Today's log history (list of entries with time)

**Step 3: Create weight log API**

Create `src/app/api/weight/route.ts`:
- POST: Log weight (weight_kg, date)
- GET: Get weight logs (last 30 days)

**Step 4: Create Log Weight page**

Create `src/app/(dashboard)/log-weight/page.tsx`:
- Number input for weight (kg)
- Date picker (default: today)
- "Save" button
- Mini chart of last 7 days (simple line chart or bars)

**End of Day 7:** Water and weight tracking work

---

### Day 8: Static Workout Plan (3 hours)

**Step 1: Create workout plan data**

Create `src/lib/constants/workout-plans.ts`:
```typescript
export const BEGINNER_BODYWEIGHT_PLAN = {
  name: 'Beginner Bodyweight',
  weeks: 4,
  daysPerWeek: 3,
  days: [
    {
      dayNumber: 1,
      name: 'Full Body A',
      exercises: [
        { exerciseId: 'pushups', sets: 3, reps: '10-12', restSeconds: 60 },
        { exerciseId: 'bodyweight_squats', sets: 3, reps: '12-15', restSeconds: 60 },
        { exerciseId: 'plank', sets: 3, reps: '30 seconds', restSeconds: 45 },
        { exerciseId: 'lunges', sets: 3, reps: '10 each leg', restSeconds: 60 },
        { exerciseId: 'mountain_climbers', sets: 3, reps: '20', restSeconds: 45 },
      ],
    },
    {
      dayNumber: 2,
      name: 'Full Body B',
      exercises: [
        { exerciseId: 'incline_pushups', sets: 3, reps: '10-12', restSeconds: 60 },
        { exerciseId: 'glute_bridges', sets: 3, reps: '15', restSeconds: 45 },
        { exerciseId: 'dead_bug', sets: 3, reps: '10 each side', restSeconds: 45 },
        { exerciseId: 'step_ups', sets: 3, reps: '10 each leg', restSeconds: 60 },
        { exerciseId: 'bicycle_crunches', sets: 3, reps: '20', restSeconds: 45 },
      ],
    },
    {
      dayNumber: 3,
      name: 'Full Body C',
      exercises: [
        { exerciseId: 'diamond_pushups', sets: 3, reps: '8-10', restSeconds: 60 },
        { exerciseId: 'single_leg_squats', sets: 3, reps: '8 each leg', restSeconds: 60 },
        { exerciseId: 'side_plank', sets: 3, reps: '20 seconds each', restSeconds: 45 },
        { exerciseId: 'calf_raises', sets: 3, reps: '20', restSeconds: 30 },
        { exerciseId: 'superman', sets: 3, reps: '12', restSeconds: 45 },
      ],
    },
  ],
}
```

**Step 2: Create workout plan API**

Create `src/app/api/workouts/plan/route.ts`:
- GET: Return the static plan for Free users
- For Pro users: return personalized plan (V1: same plan, V2: adaptive)

**Step 3: Create workout detail page**

Create `src/app/(dashboard)/log-workout/page.tsx`:
- Show today's workout (based on current day of plan)
- List exercises with name, sets, reps, rest
- "Start Workout" button
- Timer for rest periods
- "Complete" button per exercise
- "Finish Workout" button

**Step 4: Create complete workout API**

Create `src/app/api/workouts/[id]/complete/route.ts`:
- POST: Mark workout as completed
- Insert into workout_logs table
- Update streak

**Step 5: Test workout flow**
- View today's workout
- Complete exercises
- Mark as done
- Check database: workout_logs entry created

**End of Day 8:** Users can view and complete workouts

---

### Day 9: Profile + Settings (2 hours)

**Step 1: Create profile page**

Create `src/app/(dashboard)/profile/page.tsx`:
- Show user info (name, email, member since)
- Show current stats (weight, streak, total workouts)
- Edit profile button
- Subscription status
- Sign out button

**Step 2: Create settings page**

Create `src/app/(dashboard)/settings/page.tsx`:
- Notification toggles (meal reminders, water reminders, workout reminders)
- Reminder time pickers
- Update profile (weight, height, goal)
- Change password
- Delete account (with confirmation)

**Step 3: Create edit profile API**

Create `src/app/api/user/profile/route.ts`:
- PATCH: Update user_profiles table

**End of Day 9:** Users can view and edit their profile

---

### Day 10: Paywall + Pro Features (3 hours)

**Step 1: Create paywall page**

Create `src/app/(dashboard)/paywall/page.tsx`:
- "Unlock Pro" heading
- Feature comparison (Free vs Pro)
- Pricing cards (₹199/month, ₹1,499/year)
- "Start 7-day free trial" button
- FAQ section

**Step 2: Create subscription status API**

Create `src/app/api/subscription/status/route.ts`:
- GET: Return user's subscription tier and status

**Step 3: Create checkout API**

Create `src/app/api/subscription/checkout/route.ts`:
- POST: Create Razorpay order
- Return order details for frontend

**Step 4: Create verify payment API**

Create `src/app/api/subscription/verify/route.ts`:
- POST: Verify Razorpay payment signature
- Update subscriptions table
- Update users.tier to 'PRO'

**Step 5: Create cancel subscription API**

Create `src/app/api/subscription/cancel/route.ts`:
- POST: Cancel subscription (set cancel_at_period_end = true)

**Step 6: Create Razorpay webhook handler**

Create `src/app/api/webhooks/razorpay/route.ts`:
- Verify webhook signature
- Handle events: payment.captured, subscription.charged, subscription.cancelled
- Update database accordingly

**Step 7: Add Pro gate to features**

Create `src/lib/features.ts`:
```typescript
export function hasAccess(userTier: 'FREE' | 'PRO', feature: string): boolean {
  const features: Record<string, { free: boolean; pro: boolean }> = {
    macroBreakdown: { free: false, pro: true },
    personalizedWorkouts: { free: false, pro: true },
    smartWaterTarget: { free: false, pro: true },
    progressCharts: { free: false, pro: true },
    dataExport: { free: false, pro: true },
  }
  return features[feature]?.[userTier] ?? false
}
```

**Step 8: Show macro breakdown for Pro users**

Update meal summary to show protein/carbs/fat only if user is Pro
If Free user: show "See your macros — Upgrade to Pro" with link to paywall

**End of Day 10:** Paywall and Pro tier enforcement work

---

### Day 11: Razorpay Integration + Testing (3 hours)

**Step 1: Install Razorpay**
```bash
npm install razorpay
```

**Step 2: Create Razorpay instance**

Create `src/lib/razorpay.ts`:
```typescript
import Razorpay from 'razorpay'

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})
```

**Step 3: Implement checkout flow**

In checkout API:
- Create Razorpay order (amount in paise: 19900 for ₹199)
- Return order_id and key to frontend

**Step 4: Implement frontend payment**

In paywall page:
- Load Razorpay script
- On "Start trial": call checkout API → open Razorpay popup
- On success: call verify API
- On failure: show error

**Step 5: Test payment flow**
- Use Razorpay test mode
- Use test card: 4111 1111 1111 1111
- Complete payment
- Verify: users.tier updated to 'PRO'
- Verify: subscriptions table has new entry

**Step 6: Test webhook**
- Use Razorpay CLI or dashboard to send test webhook
- Verify: webhook handler processes correctly

**End of Day 11:** Payments work end-to-end

---

### Day 12: Polish + Bug Fixes (2 hours)

**Step 1: Add loading states**
- Add skeleton loaders for all data-fetching components
- Add loading spinners for buttons

**Step 2: Add error handling**
- Add error boundaries
- Add toast notifications for errors
- Add empty states for all lists

**Step 3: Mobile responsiveness**
- Test all pages on mobile viewport
- Fix any overflow issues
- Ensure bottom nav doesn't overlap content
- Test touch targets (min 44x44px)

**Step 4: Add toast notifications**
- Success: "Meal logged!", "Workout completed!", "Weight saved!"
- Error: "Something went wrong. Please try again."

**Step 5: Add empty states**
- "No meals logged today. Tap to log your first meal!"
- "No weight data yet. Start tracking!"
- "No workouts completed yet."

**End of Day 12:** App feels polished and professional

---

## Week 3: Testing + Launch Prep

### Day 13: Write Tests (2 hours)

**Step 1: Set up testing**
```bash
npm install -D jest @testing-library/react @testing-library/jest-dom @types/jest jest-environment-jsdom
```

**Step 2: Write utility tests**
- Test calculateBMR, calculateTDEE, calculateCalorieTarget
- Test calculateWaterTarget
- Test hasAccess feature flags

**Step 3: Write API tests**
- Test food search API
- Test meal log CRUD
- Test water log CRUD
- Test weight log CRUD

**Step 4: Run tests**
```bash
npm run test
```

**End of Day 13:** Core functions are tested

---

### Day 14: End-to-End Testing (2 hours)

**Step 1: Manual test checklist**

Test this entire flow as a new user:
- [ ] Sign up with email
- [ ] Complete onboarding (all 4 steps)
- [ ] See dashboard with calorie ring
- [ ] Log breakfast (search "poha", select plate, save)
- [ ] Log lunch (search "dal", "rice", "chapati", save)
- [ ] Log water (+250ml x 4)
- [ ] Log weight (70kg)
- [ ] View today's workout
- [ ] Complete workout
- [ ] Check profile page
- [ ] Check settings page
- [ ] View paywall
- [ ] Test payment (test mode)
- [ ] Verify Pro features unlocked
- [ ] Sign out
- [ ] Sign in again
- [ ] Verify data persisted

**Step 2: Fix any bugs found**

**Step 3: Test on real devices**
- Test on your Android phone (Chrome)
- Test on your laptop browser
- Ask a friend to test (send them the Vercel URL)

**End of Day 14:** Full app flow works without critical bugs

---

### Day 15: Performance + SEO (1 hour)

**Step 1: Run Lighthouse**
- Open Chrome DevTools → Lighthouse
- Run audit on dashboard page
- Target: Performance > 80, Accessibility > 90, SEO > 90

**Step 2: Optimize images**
- Use Next.js Image component for all images
- Add lazy loading for below-fold images

**Step 3: Add meta tags**
- Add proper title, description, og:image
- Add favicon

**Step 4: Add loading.tsx files**
- Add loading skeletons for dashboard, log-meal, etc.

**End of Day 15:** App loads fast and looks good in search/social previews

---

### Day 16: Prepare for Launch (2 hours)

**Step 1: Set up production environment**
- In Vercel: add all production environment variables
- In Supabase: switch from dev to production project (or use same)
- In Razorpay: switch from test to live mode
- In OneSignal: add production site URL

**Step 2: Create production deployment**
- Merge all code to main branch
- Vercel auto-deploys
- Verify production URL works

**Step 3: Set up monitoring**
- Add Sentry (optional, free tier)
- Set up Vercel Analytics
- Set up Supabase dashboard monitoring

**Step 4: Create launch checklist**
- [ ] All environment variables set in production
- [ ] Razorpay live mode activated
- [ ] Supabase RLS policies active
- [ ] OneSignal production configured
- [ ] Custom domain connected (if you bought one)
- [ ] Landing page updated with real app URL
- [ ] Social media posts ready for launch announcement

**End of Day 16:** Production environment is ready

---

### Day 17: Soft Launch (1 hour)

**Step 1: Announce to waitlist**
- Email everyone on your waitlist (use Buttondown or similar)
- Subject: "physiq-ai is live! 🎉"
- Body: "You're among the first to try physiq-ai. Here's your early access link: [URL]"

**Step 2: Post on social media**
- Instagram: "We're live! Link in bio."
- Twitter: "physiq-ai is now live. ₹199/month. Built for India. [URL]"
- LinkedIn: "After 6 weeks of building, physiq-ai is live. [URL]"

**Step 3: Post in communities**
- Reddit: "I built a fitness app that understands Indian food — it's now live"
- Facebook groups: Share with your communities

**Step 4: Monitor**
- Check Vercel Analytics for visitors
- Check Supabase for new signups
- Check Sentry for errors
- Respond to every piece of feedback

**End of Day 17:** Real users are using your app

---

### Day 18-20: Iterate Based on Feedback (2-3 hours/day)

**Daily routine:**
1. Check analytics (signups, active users, errors)
2. Read all feedback (emails, comments, DMs)
3. Fix critical bugs immediately
4. Prioritize feature requests
5. Ship small improvements daily
6. Post updates on social media

**Common V1 issues to watch for:**
- Food search not finding items → add more aliases
- Calorie calculations seem wrong → verify data
- App feels slow → optimize queries
- Users don't understand onboarding → simplify steps
- Payment fails → check Razorpay logs

**End of Week 3:** You have a live product with real users

---

## Week 4-6: Post-Launch Growth

### Week 4: Retention Focus
- Add push notifications (OneSignal)
- Add streak rewards
- Add weekly progress email
- Fix top 5 user complaints
- Goal: Day-7 retention > 25%

### Week 5: Growth Focus
- Content marketing (2 YouTube videos, daily Instagram/Twitter)
- Referral program ("Invite 3 friends, get 1 month free")
- Reach out to 10 micro-influencers
- Goal: 500 total users

### Week 6: Monetization Focus
- Optimize paywall conversion
- A/B test pricing messaging
- Add annual plan emphasis
- Goal: 20 paying users (₹3,980 MRR)

---

## Quick Reference: Daily Time Commitment

| Week | Hours/Day | Total Hours | Focus |
|------|-----------|-------------|-------|
| Week 0 (pre) | 2-3 hrs | 10 hrs | Setup |
| Week 1 | 2-3 hrs | 18 hrs | Core features |
| Week 2 | 2-3 hrs | 18 hrs | Payments + Polish |
| Week 3 | 1-2 hrs | 10 hrs | Testing + Launch |
| Week 4-6 | 1-2 hrs | 30 hrs | Growth |
| **Total** | | **~86 hrs** | |

---

## What to Build vs What to Skip

### Build in V1
- Email/password auth
- Onboarding quiz
- Food search + logging
- Calorie dashboard
- Static workout plan
- Water tracking
- Weight tracking
- Streak tracking
- Razorpay payments
- Pro/Free tier enforcement
- Basic profile/settings

### Skip to V2
- AI plate scanner
- Adaptive AI workouts
- Meal suggestions
- Progress photos
- Data export
- Social features
- Regional languages
- Video demonstrations
- Wearable integration
- Custom exercise creation

---

## Emergency: If You Get Stuck

**Supabase issues:** Check Supabase Discord or docs
**Next.js issues:** Check Next.js Discord or GitHub discussions
**Razorpay issues:** Check Razorpay support (they respond fast)
**Vercel issues:** Check Vercel Discord
**General coding:** Ask me — I'm here to help

---

*End of MVP Building Roadmap*
