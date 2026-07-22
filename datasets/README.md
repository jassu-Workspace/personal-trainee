
# Datasets — physiq-ai

This directory contains all datasets needed for the physiq-ai application.

## Directory Structure

```
datasets/
├── README.md                           ← This file
├── food/
│   ├── indian-foods-database.csv       ← 300+ Indian foods with nutrition data
│   ├── food-aliases.json               ← Regional name aliases for search
│   └── serving-units.json             ← Serving size definitions
├── exercises/
│   ├── exercises-database.csv          ← 100+ exercises with metadata
│   ├── met-values.json                 ← MET values for calorie burn calculation
│   └── workout-plans.json             ← Static workout plans (Free tier)
├── health/
│   ├── bmr-formulas.json               ← BMR calculation formulas and references
│   ├── activity-multipliers.json       ← TDEE activity level multipliers
│   ├── water-intake-guidelines.json    ← Water intake recommendations
│   └── macro-guidelines.json          ← Protein/carb/fat target guidelines
└── sources.md                          ← Source attribution for all data
```

---

## Dataset 1: Indian Food Database (`food/indian-foods-database.csv`)

**What it contains:** 300+ Indian foods with nutritional values per 100g and per common serving.

**Columns:**
| Column | Description | Example |
|--------|-------------|---------|
| `id` | Unique identifier | `food_001` |
| `english_name` | English name | `Poha` |
| `category` | Food category | `breakfast`, `main`, `side`, `snack`, `beverage`, `dessert` |
| `base_serving_unit` | Default serving unit | `plate`, `cup`, `piece`, `bowl` |
| `serving_size_g` | Grams per serving | `150` |
| `calories` | kcal per serving | `270` |
| `protein_g` | Protein per serving | `4.5` |
| `carbs_g` | Carbohydrates per serving | `45` |
| `fat_g` | Fat per serving | `8` |
| `fiber_g` | Fiber per serving | `2` |
| `is_vegetarian` | Veg/Non-veg flag | `true`/`false` |
| `region` | Region of origin | `north_india`, `south_india`, `pan_india`, `west_india`, `east_india` |

**Sources:**
- Indian Food Composition Tables (IFCT 2017) — National Institute of Nutrition
- USDA FoodData Central (for generic items)
- HealthifyMe public data

---

## Dataset 2: Food Aliases (`food/food-aliases.json`)

**What it contains:** Regional language names mapping to food IDs.

**Purpose:** When user searches "पोहा" or "Aval upma", it maps to the same food item.

**Format:**
```json
{
  "food_001": {
    "english": "Poha",
    "aliases": ["पोहा", "Aval upma", "Atukula upma", "Chivda", "Povha"],
    "languages": ["hindi", "telugu", "marathi"]
  }
}
```

---

## Dataset 3: Serving Units (`food/serving-units.json`)

**What it contains:** Common serving sizes for Indian foods.

**Purpose:** Show realistic serving options instead of just "100g".

**Format:** Each food has 3-4 serving options with multipliers.

```json
{
  "food_001": {
    "food_id": "food_001",
    "base_serving": "plate",
    "base_weight_g": 150,
    "options": [
      { "unit": "small_plate", "weight_g": 100, "multiplier": 0.67 },
      { "unit": "plate", "weight_g": 150, "multiplier": 1.0 },
      { "unit": "large_plate", "weight_g": 200, "multiplier": 1.33 },
      { "unit": "100g", "weight_g": 100, "multiplier": 0.67 }
    ]
  }
}
```

---

## Dataset 4: Exercise Database (`exercises/exercises-database.csv`)

**What it contains:** 100+ exercises with metadata.

**Columns:**
| Column | Description |
|--------|-------------|
| `id` | Unique ID |
| `name` | Exercise name |
| `primary_muscle` | Primary muscle group |
| `secondary_muscles` | Secondary muscle groups |
| `equipment` | `none`, `dumbbell`, `barbell`, `resistance_band`, `machine`, `cable` |
| `difficulty` | `beginner`, `intermediate`, `advanced` |
| `category` | `strength`, `cardio`, `flexibility`, `balance` |
| `instructions` | Step-by-step instructions |
| `met_value` | MET value for calorie burn |

**Sources:**
- yuhonas/free-exercise-db (GitHub, public domain)
- Compendium of Physical Activities (MET values)
- ACE Fitness exercise library

---

## Dataset 5: MET Values (`exercises/met-values.json`)

**What it contains:** Metabolic Equivalent of Task values for calorie calculation.

**Formula:**
```
Calories burned = MET × weight_kg × duration_hours
```

**Example:** MET 8.0 (push-ups) × 70kg × 0.5 hours = 280 calories

---

## Dataset 6: Workout Plans (`exercises/workout-plans.json`)

**What it contains:** Static workout plans for Free and Pro tiers.

**Free tier:** 4-week bodyweight beginner plan (provided in code)
**Pro tier:** Multiple adaptive plans based on:
- Fitness level (beginner/intermediate/advanced)
- Equipment access (none/dumbbells/full gym)
- Goal (lose fat/build muscle/stay healthy)
- Days per week (3/4/5/6)

---

## Dataset 7: BMR Formulas (`health/bmr-formulas.json`)

**What it contains:** Formula references for calculating Basal Metabolic Rate.

**Primary formula used:** Mifflin-St Jeor Equation (most accurate for general population)
```
Men:   BMR = (10 × weight_kg) + (6.25 × height_cm) - (5 × age) + 5
Women: BMR = (10 × weight_kg) + (6.25 × height_cm) - (5 × age) - 161
```

**Reference values included:**
- Harris-Benedict Equation (alternative)
- Katch-McArdle Formula (if body fat % known)

---

## Dataset 8: Activity Multipliers (`health/activity-multipliers.json`)

**What it contains:** Multipliers to calculate TDEE from BMR.

| Activity Level | Multiplier | Description |
|----------------|-----------|-------------|
| Sedentary | 1.2 | Little or no exercise |
| Light | 1.375 | Light exercise 1-3 days/week |
| Moderate | 1.55 | Moderate exercise 3-5 days/week |
| Active | 1.725 | Hard exercise 6-7 days/week |
| Very Active | 1.9 | Very hard exercise, physical job |

---

## Dataset 9: Water Intake Guidelines (`health/water-intake-guidelines.json`)

**What it contains:** Water intake recommendations.

**Formula used:** 35ml per kg of body weight + activity bonus

| Activity Level | Bonus |
|----------------|-------|
| Sedentary | +0ml |
| Light | +200ml |
| Moderate | +350ml |
| Active | +500ml |
| Very Active | +700ml |

---

## Dataset 10: Macro Guidelines (`health/macro-guidelines.json`)

**What it contains:** Recommended macronutrient targets based on goal.

| Goal | Protein | Carbs | Fat |
|------|---------|-------|-----|
| Lose fat | 30% | 40% | 30% |
| Build muscle | 35% | 45% | 20% |
| Stay healthy | 25% | 50% | 25% |

**Protein reference:** 1.6-2.2g per kg of body weight for muscle building

---

## How to Use These Datasets

### In Your Application:

1. **Seed the database** — Import CSV files into Supabase tables
2. **Reference JSON files** — Load them as constants in your frontend
3. **Use serving units** — Show realistic portions when logging food
4. **Use workout plans** — Generate exercise schedules for users

### Importing to Supabase:

For each CSV file:
1. Go to Supabase Dashboard → Table Editor
2. Select the target table
3. Click "Import CSV"
4. Map columns
5. Confirm import

---

## Data Quality Notes

- Food nutrition values are averages — actual values vary by brand, preparation method, and portion size
- Calorie burn estimates are approximations — individual metabolism varies
- Always show "approximate" disclaimer next to calorie numbers
- Users can override values with custom entries (Pro feature)

---

## License & Attribution

- IFCT 2017 data: Government of India, National Institute of Nutrition (public domain)
- Exercise data: Free Exercise DB (public domain)
- MET values: Compendium of Physical Activities (public domain)
- USDA data: Public domain

See `sources.md` for full attribution.

---

*Last updated: 2026-06-26*
