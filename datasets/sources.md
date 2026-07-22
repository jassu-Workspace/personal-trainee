# Data Sources & Attribution

This document lists all sources used for the physiq-ai datasets.

---

## 1. Indian Food Database (`food/indian-foods-database.csv`)

### Primary Source
- **Indian Food Composition Tables (IFCT 2017)**
  - National Institute of Nutrition (NIN), Hyderabad, India
  - Published by: T. Longvah et al.
  - URL: https://www.nin.res.in/ebooks/IFCT2017.pdf
  - License: Government of India public domain data
  - Coverage: 528 key Indian foods with 150+ nutrients per food

### Secondary Sources
- **USDA FoodData Central**
  - URL: https://fdc.nal.usda.gov/
  - License: Public domain
  - Used for generic food items not in IFCT
  
- **HealthifyMe Public Data**
  - URL: https://www.healthify.me
  - Used for common branded items and restaurant dishes

### Additional References
- **Kaggle: Indian Food Nutrition Dataset**
  - URL: https://www.kaggle.com/datasets/shadab80k/indian-food-nutrition-and-calories-dataset
  - License: CC0 Public Domain

---

## 2. Food Aliases (`food/food-aliases.json`)

### Sources
- IFCT 2017 (regional language names)
- Wiktionary (Hindi/Tamil/Telugu translations)
- Manual curation for common colloquial names
- User-submitted suggestions (post-launch)

---

## 3. Serving Units (`food/serving-units.json`)

### Sources
- IFCT 2017 (standard serving sizes)
- NAM (National Association of Metro) guidelines
- Manual estimation for plate/cup/bowl sizes based on standard Indian kitchenware

---

## 4. Exercise Database (`exercises/exercises-database.csv`)

### Primary Source
- **Free Exercise DB (yuhonas/free-exercise-db)**
  - URL: https://github.com/yuhonas/free-exercise-db
  - License: Public Domain
  - Coverage: 800+ exercises with images, instructions, muscle groups

### Secondary Sources
- **ACE Fitness Exercise Library**
  - URL: https://www.acefitness.org/education-and-resources/lifestyle/exercise-library/
  - Used for exercise instructions and form cues

- **Compendium of Physical Activities (MET values)**
  - Published by: Ainsworth et al., updated 2023
  - URL: https://sites.google.com/site/compendiumofphysicalactivities/
  - License: Public domain
  - Used for calorie burn calculations

---

## 5. MET Values (`exercises/met-values.json`)

### Source
- **Compendium of Physical Activities**
  - URL: https://sites.google.com/site/compendiumofphysicalactivities/
  - Maintained by: Dr. Barbara Ainsworth, Arizona State University
  - License: Public domain
  - Used for: Calculating calories burned during exercise

---

## 6. Workout Plans (`exercises/workout-plans.json`)

### Sources
- **ACE Fitness Workout Guidelines**
  - URL: https://www.acefitness.org/
  - Used for: Progressive overload principles, exercise selection

- **ACSM (American College of Sports Medicine) Guidelines**
  - URL: https://www.acsm.org/
  - Used for: Frequency, intensity, time, type (FITT) principles

- **Manual curation** based on beginner fitness best practices

---

## 7. BMR Formulas (`health/bmr-formulas.json`)

### Primary Source
- **Mifflin-St Jeor Equation (1990)**
  - Published by: Mifflin MD, St Jeor ST, et al.
  - Journal: American Journal of Clinical Nutrition
  - Accuracy: ±10% for most adults
  - Recommended by: Academy of Nutrition and Dietetics

### Alternative Sources
- **Harris-Benedict Equation (Revised 1984)**
  - Published by: Harris JA, Benedict FG
  - Journal: Proceedings of the National Academy of Sciences

- **Katch-McArdle Formula**
  - Published by: Katch FI, McArdle WD
  - Used when body fat percentage is known

---

## 8. Activity Multipliers (`health/activity-multipliers.json`)

### Source
- **Mifflin-St Jeor Equation Standard Multipliers**
  - Published alongside the BMR equation
  - Standard multipliers used in clinical practice
  - Validated across multiple populations

---

## 9. Water Intake Guidelines (`health/water-intake-guidelines.json`)

### Sources
- **National Academies of Sciences, Engineering, and Medicine (2005)**
  - Dietary Reference Intakes for Water
  - URL: https://www.nationalacademies.org/
  - Recommendation: ~3.7L/day men, ~2.7L/day women (from all sources)

- **Manual calculation formula**
  - Base: 35ml/kg body weight (commonly used in Indian fitness apps)
  - Activity bonus: Based on sweat rate estimates

---

## 10. Macro Guidelines (`health/macro-guidelines.json`)

### Sources
- **ISSN (International Society of Sports Nutrition) Position Stands**
  - URL: https://jissn.biomedcentral.com/
  - Used for: Protein recommendations for athletes

- **IOM (Institute of Medicine) Macronutrient Ranges**
  - Acceptable Macronutrient Distribution Ranges (AMDR)
  - Protein: 10-35% of calories
  - Carbs: 45-65% of calories
  - Fat: 20-35% of calories

- **Manual curation** based on fitness-specific goals

---

## Data Quality Notes

1. **Food nutrition values are averages** — actual values vary by brand, preparation method, and portion size
2. **Calorie burn estimates are approximations** — individual metabolism varies by ±15%
3. **BMR formulas are estimates** — actual BMR varies by ±10-15%
4. **Always show "approximate" disclaimer** next to calorie numbers in the app
5. **Users can override values** with custom entries (Pro feature)

---

## License Summary

All data in this directory is either:
- Public domain (government data, academic publications)
- Open source (public domain or MIT-licensed databases)
- Manually curated from public sources

No proprietary or licensed data is included.

---

*Last updated: 2026-06-26*
