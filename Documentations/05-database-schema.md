# Database Schema — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active
**Database:** PostgreSQL (Supabase)
**ORM:** Drizzle ORM

---

## 1. Overview

The database uses PostgreSQL hosted on Supabase. All tables have Row-Level Security (RLS) enabled so users can only access their own data. The schema is designed for a single-tenant application where each user's data is isolated.

### Naming Conventions
- Table names: `snake_case`, plural (e.g., `meal_logs`)
- Column names: `snake_case` (e.g., `user_id`)
- Primary keys: `id` (UUID)
- Foreign keys: `{table}_id` (e.g., `user_id`)
- Timestamps: `created_at`, `updated_at`, `deleted_at` (soft delete)

---

## 2. Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────────┐
│     users       │       │   user_profiles     │
├─────────────────┤       ├─────────────────────┤
│ id (PK, UUID)   │──1:1──│ id (PK, UUID)       │
│ email           │       │ user_id (FK)        │
│ tier            │       │ name                │
│ created_at      │       │ age                 │
│ updated_at      │       │ gender              │
└────────┬────────┘       │ weight              │
         │                │ height              │
         │ 1              │ goal                │
         │                │ activity_level      │
         │                │ dietary_preference  │
         │                │ fitness_level       │
         │                │ workout_days_week   │
         │                │ workout_duration    │
         │                │ equipment_access    │
         │                │ calorie_target      │
         │                └─────────────────────┘
         │
         │ 1
         │
         ├─────────────────────────────────────────┐
         │                                         │
         ▼ 1:*                                   ▼ 1:*
┌─────────────────────┐               ┌─────────────────────┐
│     meal_logs       │               │    water_logs       │
├─────────────────────┤               ├─────────────────────┤
│ id (PK, UUID)       │               │ id (PK, UUID)       │
│ user_id (FK)        │               │ user_id (FK)        │
│ date                │               │ amount_ml           │
│ meal_type           │               │ logged_at           │
│ created_at          │               │ created_at          │
└────────┬────────────┘               └─────────────────────┘
         │
         │ 1:*
         ▼
┌─────────────────────┐       ┌─────────────────────┐
│   meal_log_items    │       │  food_dictionary    │
├─────────────────────┤       ├─────────────────────┤
│ id (PK, UUID)       │       │ id (PK, UUID)       │
│ meal_log_id (FK)    │──*:1──│ english_name        │
│ food_id (FK)        │       │ regional_aliases    │
│ serving_unit        │       │ base_serving_unit   │
│ quantity            │       │ serving_size_g      │
│ created_at          │       │ calories            │
└─────────────────────┘       │ protein             │
                              │ carbs               │
                              │ fat                 │
                              │ fiber               │
                              │ created_at          │
                              └─────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐
│    weight_logs      │       │   workout_plans     │
├─────────────────────┤       ├─────────────────────┤
│ id (PK, UUID)       │       │ id (PK, UUID)       │
│ user_id (FK)        │       │ user_id (FK)        │
│ weight_kg           │       │ plan_type           │
│ date                │       │ name                │
│ created_at          │       │ week_number         │
└─────────────────────┘       │ is_active           │
                              │ created_at          │
                              └────────┬────────────┘
                                       │ 1:*
                                       ▼
                              ┌─────────────────────┐
                              │  workout_plan_days  │
                              ├─────────────────────┤
                              │ id (PK, UUID)       │
                              │ plan_id (FK)        │
                              │ day_number          │
                              │ name                │
                              │ completed           │
                              │ completed_at        │
                              │ created_at          │
                              └────────┬────────────┘
                                       │ 1:*
                                       ▼
                              ┌─────────────────────┐
                              │ workout_plan_exercises│
                              ├─────────────────────┤
                              │ id (PK, UUID)       │
                              │ plan_day_id (FK)    │
                              │ exercise_id (FK)    │
                              │ sets                │
                              │ reps                │
                              │ rest_seconds        │
                              │ order_index         │
                              │ created_at          │
                              └─────────────────────┘

                              ┌─────────────────────┐
                              │    exercises        │
                              ├─────────────────────┤
                              │ id (PK, UUID)       │
                              │ name                │
                              │ description         │
                              │ difficulty          │
                              │ equipment           │
                              │ muscle_groups       │
                              │ instructions        │
                              │ video_url           │
                              │ created_at          │
                              └─────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐
│    subscriptions    │       │  weekly_checkins    │
├─────────────────────┤       ├─────────────────────┤
│ id (PK, UUID)       │       │ id (PK, UUID)       │
│ user_id (FK)        │       │ user_id (FK)        │
│ tier                │       │ week_number         │
│ status              │       │ difficulty_feedback │
│ razorpay_plan_id    │       │ comments            │
│ razorpay_sub_id     │       │ created_at          │
│ current_period_end  │       └─────────────────────┘
│ cancel_at_period_end│
│ created_at          │
│ updated_at          │
└─────────────────────┘

┌─────────────────────┐
│    workout_logs     │
├─────────────────────┤
│ id (PK, UUID)       │
│ user_id (FK)        │
│ plan_day_id (FK)    │
│ duration_minutes    │
│ exercises_completed │ (JSONB)
│ completed_at        │
│ created_at          │
└─────────────────────┘
```

---

## 3. Table Definitions

### 3.1 users

Primary user authentication table (managed by Supabase Auth).

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  tier VARCHAR(10) NOT NULL DEFAULT 'FREE' CHECK (tier IN ('FREE', 'PRO')),
  onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_tier ON users(tier);

-- RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  USING (auth.uid() = id);
```

### 3.2 user_profiles

Extended profile information collected during onboarding.

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100),
  age INTEGER CHECK (age >= 18 AND age <= 80),
  gender VARCHAR(20) CHECK (gender IN ('male', 'female', 'other')),
  weight_kg DECIMAL(5,2) CHECK (weight_kg >= 30 AND weight_kg <= 300),
  height_cm DECIMAL(5,2) CHECK (height_cm >= 100 AND height_cm <= 250),
  goal VARCHAR(30) CHECK (goal IN ('lose_fat', 'build_muscle', 'stay_healthy')),
  activity_level VARCHAR(20) CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  dietary_preference VARCHAR(20) CHECK (dietary_preference IN ('veg', 'non_veg', 'vegan', 'eggetarian')),
  fitness_level VARCHAR(20) CHECK (fitness_level IN ('beginner', 'intermediate', 'advanced')),
  workout_days_per_week INTEGER CHECK (workout_days_per_week >= 1 AND workout_days_per_week <= 7),
  workout_duration INTEGER CHECK (workout_duration IN (15, 30, 45, 60)),
  equipment_access VARCHAR(20) CHECK (equipment_access IN ('none', 'dumbbells', 'full_gym')),
  calorie_target INTEGER NOT NULL DEFAULT 2000,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Indexes
CREATE INDEX idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX idx_user_profiles_goal ON user_profiles(goal);

-- RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);
```

### 3.3 food_dictionary

Bundled Indian food database (read-only for users).

```sql
CREATE TABLE food_dictionary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  english_name VARCHAR(200) NOT NULL,
  regional_aliases TEXT[] DEFAULT '{}',
  base_serving_unit VARCHAR(50) NOT NULL,
  serving_size_g DECIMAL(8,2) NOT NULL,
  calories DECIMAL(8,2) NOT NULL,
  protein DECIMAL(8,2) NOT NULL DEFAULT 0,
  carbs DECIMAL(8,2) NOT NULL DEFAULT 0,
  fat DECIMAL(8,2) NOT NULL DEFAULT 0,
  fiber DECIMAL(8,2) NOT NULL DEFAULT 0,
  category VARCHAR(50),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_food_dictionary_name ON food_dictionary USING GIN (to_tsvector('english', english_name));
CREATE INDEX idx_food_dictionary_aliases ON food_dictionary USING GIN (regional_aliases);
CREATE INDEX idx_food_dictionary_category ON food_dictionary(category);

-- RLS
ALTER TABLE food_dictionary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view food dictionary"
  ON food_dictionary FOR SELECT
  USING (TRUE);
```

### 3.4 meal_logs

Daily meal entries per user.

```sql
CREATE TABLE meal_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  meal_type VARCHAR(20) NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_meal_logs_user_id ON meal_logs(user_id);
CREATE INDEX idx_meal_logs_date ON meal_logs(date);
CREATE INDEX idx_meal_logs_user_date ON meal_logs(user_id, date);
CREATE INDEX idx_meal_logs_meal_type ON meal_logs(meal_type);

-- RLS
ALTER TABLE meal_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own meals"
  ON meal_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meals"
  ON meal_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own meals"
  ON meal_logs FOR DELETE
  USING (auth.uid() = user_id);
```

### 3.5 meal_log_items

Individual food items within a meal.

```sql
CREATE TABLE meal_log_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_log_id UUID NOT NULL REFERENCES meal_logs(id) ON DELETE CASCADE,
  food_id UUID NOT NULL REFERENCES food_dictionary(id),
  serving_unit VARCHAR(50) NOT NULL,
  quantity DECIMAL(5,2) NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_meal_log_items_meal_log_id ON meal_log_items(meal_log_id);
CREATE INDEX idx_meal_log_items_food_id ON meal_log_items(food_id);

-- RLS
ALTER TABLE meal_log_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own meal items"
  ON meal_log_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM meal_logs
      WHERE meal_logs.id = meal_log_items.meal_log_id
      AND meal_logs.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own meal items"
  ON meal_log_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM meal_logs
      WHERE meal_logs.id = meal_log_items.meal_log_id
      AND meal_logs.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own meal items"
  ON meal_log_items FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM meal_logs
      WHERE meal_logs.id = meal_log_items.meal_log_id
      AND meal_logs.user_id = auth.uid()
    )
  );
```

### 3.6 water_logs

Water intake entries.

```sql
CREATE TABLE water_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount_ml INTEGER NOT NULL CHECK (amount_ml > 0 AND amount_ml <= 5000),
  logged_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_water_logs_user_id ON water_logs(user_id);
CREATE INDEX idx_water_logs_logged_at ON water_logs(logged_at);
CREATE INDEX idx_water_logs_user_date ON water_logs(user_id, DATE(logged_at));

-- RLS
ALTER TABLE water_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own water logs"
  ON water_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own water logs"
  ON water_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own water logs"
  ON water_logs FOR DELETE
  USING (auth.uid() = user_id);
```

### 3.7 weight_logs

Weight tracking entries.

```sql
CREATE TABLE weight_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  weight_kg DECIMAL(5,2) NOT NULL CHECK (weight_kg >= 30 AND weight_kg <= 300),
  date DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Indexes
CREATE INDEX idx_weight_logs_user_id ON weight_logs(user_id);
CREATE INDEX idx_weight_logs_date ON weight_logs(date);
CREATE INDEX idx_weight_logs_user_date ON weight_logs(user_id, date);

-- RLS
ALTER TABLE weight_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own weight logs"
  ON weight_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own weight logs"
  ON weight_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own weight logs"
  ON weight_logs FOR UPDATE
  USING (auth.uid() = user_id);
```

### 3.8 exercises

Exercise library (read-only for users).

```sql
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  equipment VARCHAR(20) NOT NULL CHECK (equipment IN ('none', 'dumbbells', 'full_gym', 'resistance_bands', 'barbell')),
  muscle_groups TEXT[] NOT NULL DEFAULT '{}',
  instructions TEXT[] NOT NULL DEFAULT '{}',
  video_url VARCHAR(500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_exercises_difficulty ON exercises(difficulty);
CREATE INDEX idx_exercises_equipment ON exercises(equipment);
CREATE INDEX idx_exercises_muscle_groups ON exercises USING GIN (muscle_groups);

-- RLS
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view exercises"
  ON exercises FOR SELECT
  USING (TRUE);
```

### 3.9 workout_plans

User workout plans (static for Free, personalized for Pro).

```sql
CREATE TABLE workout_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_type VARCHAR(20) NOT NULL CHECK (plan_type IN ('static', 'personalized')),
  name VARCHAR(200) NOT NULL,
  week_number INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_workout_plans_user_id ON workout_plans(user_id);
CREATE INDEX idx_workout_plans_active ON workout_plans(user_id, is_active);

-- RLS
ALTER TABLE workout_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own plans"
  ON workout_plans FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "System can create plans"
  ON workout_plans FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### 3.10 workout_plan_days

Individual days within a workout plan.

```sql
CREATE TABLE workout_plan_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES workout_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  name VARCHAR(200) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_workout_plan_days_plan_id ON workout_plan_days(plan_id);

-- RLS
ALTER TABLE workout_plan_days ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own plan days"
  ON workout_plan_days FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM workout_plans
      WHERE workout_plans.id = workout_plan_days.plan_id
      AND workout_plans.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own plan days"
  ON workout_plan_days FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM workout_plans
      WHERE workout_plans.id = workout_plan_days.plan_id
      AND workout_plans.user_id = auth.uid()
    )
  );
```

### 3.11 workout_plan_exercises

Exercises within a workout plan day.

```sql
CREATE TABLE workout_plan_exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_day_id UUID NOT NULL REFERENCES workout_plan_days(id) ON DELETE CASCADE,
  exercise_id UUID NOT NULL REFERENCES exercises(id),
  sets INTEGER NOT NULL CHECK (sets > 0),
  reps VARCHAR(50) NOT NULL,
  rest_seconds INTEGER NOT NULL DEFAULT 60,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_workout_plan_exercises_day_id ON workout_plan_exercises(plan_day_id);

-- RLS
ALTER TABLE workout_plan_exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own plan exercises"
  ON workout_plan_exercises FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM workout_plan_days
      JOIN workout_plans ON workout_plans.id = workout_plan_days.plan_id
      WHERE workout_plan_days.id = workout_plan_exercises.plan_day_id
      AND workout_plans.user_id = auth.uid()
    )
  );
```

### 3.12 workout_logs

Completed workout sessions.

```sql
CREATE TABLE workout_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_day_id UUID REFERENCES workout_plan_days(id),
  duration_minutes INTEGER,
  exercises_completed JSONB NOT NULL DEFAULT '[]',
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_workout_logs_user_id ON workout_logs(user_id);
CREATE INDEX idx_workout_logs_completed_at ON workout_logs(completed_at);

-- RLS
ALTER TABLE workout_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own workout logs"
  ON workout_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workout logs"
  ON workout_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### 3.13 subscriptions

Subscription and payment tracking.

```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tier VARCHAR(10) NOT NULL CHECK (tier IN ('FREE', 'PRO')),
  status VARCHAR(20) NOT NULL CHECK (status IN ('active', 'cancelled', 'expired', 'past_due')),
  razorpay_plan_id VARCHAR(100),
  razorpay_subscription_id VARCHAR(100),
  razorpay_customer_id VARCHAR(100),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Indexes
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_razorpay ON subscriptions(razorpay_subscription_id);

-- RLS
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscription"
  ON subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "System can manage subscriptions"
  ON subscriptions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "System can update subscriptions"
  ON subscriptions FOR UPDATE
  USING (auth.uid() = user_id);
```

### 3.14 weekly_checkins

Pro user weekly feedback.

```sql
CREATE TABLE weekly_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL,
  difficulty_feedback VARCHAR(20) CHECK (difficulty_feedback IN ('too_easy', 'just_right', 'too_hard')),
  comments TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, week_number)
);

-- Indexes
CREATE INDEX idx_weekly_checkins_user_id ON weekly_checkins(user_id);

-- RLS
ALTER TABLE weekly_checkins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own check-ins"
  ON weekly_checkins FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own check-ins"
  ON weekly_checkins FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

---

## 4. Database Functions

### 4.1 Calculate Calorie Target

```sql
CREATE OR REPLACE FUNCTION calculate_calorie_target(
  p_weight_kg DECIMAL,
  p_height_cm DECIMAL,
  p_age INTEGER,
  p_gender VARCHAR,
  p_activity_level VARCHAR,
  p_goal VARCHAR
) RETURNS INTEGER AS $$
DECLARE
  bmr DECIMAL;
  tdee DECIMAL;
  target INTEGER;
BEGIN
  -- Mifflin-St Jeor Equation
  IF p_gender = 'male' THEN
    bmr := (10 * p_weight_kg) + (6.25 * p_height_cm) - (5 * p_age) + 5;
  ELSE
    bmr := (10 * p_weight_kg) + (6.25 * p_height_cm) - (5 * p_age) - 161;
  END IF;

  -- Activity multiplier
  tdee := bmr * CASE p_activity_level
    WHEN 'sedentary' THEN 1.2
    WHEN 'light' THEN 1.375
    WHEN 'moderate' THEN 1.55
    WHEN 'active' THEN 1.725
    WHEN 'very_active' THEN 1.9
  END;

  -- Goal adjustment
  target := CASE p_goal
    WHEN 'lose_fat' THEN tdee - 500
    WHEN 'build_muscle' THEN tdee + 300
    WHEN 'stay_healthy' THEN tdee
  END;

  RETURN ROUND(target);
END;
$$ LANGUAGE plpgsql;
```

### 4.2 Calculate Water Target

```sql
CREATE OR REPLACE FUNCTION calculate_water_target(
  p_weight_kg DECIMAL,
  p_activity_level VARCHAR
) RETURNS INTEGER AS $$
DECLARE
  base_ml INTEGER;
  activity_bonus INTEGER;
BEGIN
  -- Base: 35ml per kg body weight
  base_ml := ROUND(p_weight_kg * 35);

  -- Activity bonus
  activity_bonus := CASE p_activity_level
    WHEN 'sedentary' THEN 0
    WHEN 'light' THEN 200
    WHEN 'moderate' THEN 350
    WHEN 'active' THEN 500
    WHEN 'very_active' THEN 700
  END;

  RETURN base_ml + activity_bonus;
END;
$$ LANGUAGE plpgsql;
```

---

## 5. Seed Data

### 5.1 Food Dictionary (Sample)

```sql
INSERT INTO food_dictionary (english_name, regional_aliases, base_serving_unit, serving_size_g, calories, protein, carbs, fat, fiber, category) VALUES
  ('Poha', ARRAY['पोहा', 'Aval upma', 'Atukula upma'], 'plate', 150, 270, 4.5, 45, 8, 2, 'breakfast'),
  ('Plain Rice', ARRAY['चावल', 'Annam', 'Choru'], 'cup', 150, 206, 4.3, 45, 0.4, 0.6, 'main'),
  ('Dal (Toor)', ARRAY['तूर दाल', 'Kandi pappu'], 'cup', 100, 116, 7.7, 19, 1.5, 3.2, 'main'),
  ('Chapati', ARRAY['रोटी', 'Phulka'], 'piece', 40, 120, 3.3, 18, 3.5, 2.7, 'main'),
  ('Curd', ARRAY['दही', 'Thayir'], 'cup', 100, 98, 3.5, 4.5, 5, 0, 'side'),
  ('Chicken Curry', ARRAY['चिकन करी', 'Kodi kura'], 'cup', 150, 260, 25, 8, 15, 2, 'main'),
  ('Egg (Boiled)', ARRAY['अंडा', 'Guddu'], 'piece', 50, 78, 6.3, 0.6, 5.3, 0, 'snack'),
  ('Upma', ARRAY['उपमा', 'Sev'], 'plate', 150, 230, 5, 35, 7, 2.5, 'breakfast'),
  ('Sambar', ARRAY['सांभर', 'Pappu charu'], 'cup', 150, 100, 5, 15, 3, 4, 'side'),
  ('Sabzi (Mixed Veg)', ARRAY['सब्जी', 'Kura'], 'cup', 100, 90, 3, 12, 4, 3.5, 'main');
```

### 5.2 Exercises (Sample)

```sql
INSERT INTO exercises (name, description, difficulty, equipment, muscle_groups, instructions) VALUES
  ('Push-ups', 'Standard push-up from plank position', 'beginner', 'none', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['Start in plank position with hands shoulder-width apart', 'Lower your chest to the floor', 'Push back up to starting position', 'Keep your core engaged throughout']),
  ('Bodyweight Squats', 'Standard squat without weight', 'beginner', 'none', ARRAY['quadriceps', 'glutes', 'hamstrings'], ARRAY['Stand with feet shoulder-width apart', 'Lower down as if sitting in a chair', 'Keep knees behind toes', 'Return to standing']),
  ('Plank', 'Isometric core hold', 'beginner', 'none', ARRAY['core', 'shoulders'], ARRAY['Start in push-up position on forearms', 'Keep body in straight line', 'Engage core and glutes', 'Hold for prescribed time']),
  ('Dumbbell Bench Press', 'Chest press with dumbbells', 'intermediate', 'dumbbells', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['Lie on bench with dumbbells at chest', 'Press dumbbells up until arms extended', 'Lower slowly to chest', 'Keep feet flat on floor']),
  ('Dumbbell Rows', 'Single-arm row with dumbbell', 'intermediate', 'dumbbells', ARRAY['back', 'biceps'], ARRAY['Place one knee and hand on bench', 'Pull dumbbell to hip', 'Lower slowly', 'Keep back flat']);
```

---

## 6. Migrations

Migrations are managed by Drizzle ORM. Run with:

```bash
npx drizzle-kit generate
npx drizzle-kit push
```

---

*End of Database Schema*
