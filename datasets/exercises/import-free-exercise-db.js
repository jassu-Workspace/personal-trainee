/**
 * Import script for yuhonas/free-exercise-db
 *
 * HOW TO USE:
 * 1. Clone the repo:  git clone https://github.com/yuhonas/free-exercise-db.git
 * 2. Install deps:    npm install
 * 3. Build:           npm run build
 * 4. Run this script: node import-free-exercise-db.js
 *
 * The repo structure after build:
 *   free-exercise-db/
 *   ├── dist/
 *   │   └── exercises.json    ← This is the main data file (800+ exercises)
 *   ├── images/
 *   │   └── *.jpg             ← Exercise images (optional, can skip for MVP)
 *   └── exercises/
 *       └── *.json            ← Individual exercise JSON files
 *
 * DATA STRUCTURE of exercises.json:
 * Each exercise object has:
 *   - id: string (e.g., "ex-1")
 *   - name: string (e.g., "3/4 Sit-Up")
 *   - force: string ("pull" | "push" | null)
 *   - level: string ("beginner" | "intermediate" | "expert")
 *   - mechanic: string ("compound" | "isolation" | null)
 *   - equipment: string (e.g., "body only", "dumbbell", "barbell", etc.)
 *   - primaryMuscles: string[] (e.g., ["abdominals"])
 *   - secondaryMuscles: string[] (e.g., ["hip flexors"])
 *   - instructions: string[] (step-by-step)
 *   - category: string ("strength" | "stretching" | "powerlifting" | "strongman" | "olympic weightlifting" | "cardio")
 *   - images: string[] (URLs to exercise images)
 *
 * MAPPING TO OUR DATABASE:
 *   id               → id (prefix with "ex_")
 *   name             → name
 *   primaryMuscles[0]→ primary_muscle
 *   secondaryMuscles → secondary_muscles (comma-separated)
 *   equipment        → equipment (mapped to our enum: none/dumbbell/barbell/...)
 *   level            → difficulty (beginner/intermediate/advanced)
 *   category         → category (mapped to our enum)
 *   instructions     → instructions (joined with semicolons)
 *   images           → image_url (first image only, optional)
 */

const fs = require('fs');
const path = require('path');

// ============================================================
// STEP 1: Load the exercises.json file
// ============================================================
// Update this path to where you cloned the repo
const INPUT_FILE = path.join(__dirname, 'free-exercise-db', 'dist', 'exercises.json');
const OUTPUT_DIR = __dirname;

// Equipment mapping from free-exercise-db to our schema
const EQUIPMENT_MAP = {
  'body only': 'none',
  'bodyweight': 'none',
  'none': 'none',
  'no equipment': 'none',
  'dumbbell': 'dumbbell',
  'dumbbells': 'dumbbell',
  'barbell': 'barbell',
  'ez-curl bar': 'barbell',
  'kettlebells': 'dumbbell',
  'kettlebell': 'dumbbell',
  'cable': 'cable',
  'cables': 'cable',
  'machine': 'machine',
  'leverage machine': 'machine',
  'smith machine': 'machine',
  'hammer strength machine': 'machine',
  'bands': 'resistance_band',
  'e-z curl bar': 'barbell',
  'exercise ball': 'none',
  'foam roll': 'none',
  'medicine ball': 'dumbbell',
  'stability ball': 'none',
  'swiss ball': 'none',
  'bOSu': 'none',
  'other': 'none',
  'pull-up bar': 'none',
  'skierg machine': 'machine',
  'assisted': 'machine',
  'roller': 'none',
  'trap bar': 'barbell',
  'tire': 'none',
  ' rope': 'none',
  'sandbag': 'dumbbell',
  'gHD machine': 'machine',
  'plyo box': 'none',
  'step-up bench': 'none',
  'sled': 'machine',
  'wHammer': 'none',
  'weighted': 'dumbbell',
  'drag curl': 'dumbbell',
  'jump rope': 'none',
  'elliptical machine': 'machine',
  'stationary bike': 'machine',
  'row machine': 'machine',
  'recumbent bike': 'machine',
  'rowing machine': 'machine',
  'spin bike': 'machine',
  'stair stepper': 'machine',
  'treadmill': 'machine',
};

// Difficulty mapping
const DIFFICULTY_MAP = {
  'beginner': 'beginner',
  'intermediate': 'intermediate',
  'expert': 'advanced',
};

// Category mapping
const CATEGORY_MAP = {
  'strength': 'strength',
  'cardio': 'cardio',
  'stretching': 'flexibility',
  'powerlifting': 'strength',
  'strongman': 'strength',
  'olympic weightlifting': 'strength',
};

// MET value mapping by category + level
const MET_MAP = {
  'strength': { beginner: 3.5, intermediate: 5.0, advanced: 6.0 },
  'cardio': { beginner: 5.0, intermediate: 7.0, advanced: 10.0 },
  'flexibility': { beginner: 2.5, intermediate: 3.0, advanced: 3.5 },
};

// Muscle normalization
const MUSCLE_MAP = {
  'abdominals': 'core',
  'abductors': 'hip_abductors',
  'adductors': 'hip_adductors',
  'biceps': 'biceps',
  'calves': 'calves',
  'chest': 'chest',
  'forearms': 'forearms',
  'glutes': 'glutes',
  'hamstrings': 'hamstrings',
  'hip flexors': 'hip_flexors',
  'lats': 'back',
  'lower back': 'lower_back',
  'middle back': 'back',
  'neck': 'neck',
  'quadriceps': 'quadriceps',
  'shoulders': 'shoulders',
  'traps': 'traps',
  'triceps': 'triceps',
};

function mapExercise(exercise, index) {
  const id = `ex_${String(index + 1).padStart(3, '0')}`;
  const equipment = EQUIPMENT_MAP[exercise.equipment?.toLowerCase()] || 'none';
  const difficulty = DIFFICULTY_MAP[exercise.level] || 'beginner';
  const category = CATEGORY_MAP[exercise.category?.toLowerCase()] || 'strength';
  const primaryMuscle = MUSCLE_MAP[exercise.primaryMuscles?.[0]?.toLowerCase()] || 'full_body';
  const secondaryMuscles = (exercise.secondaryMuscles || [])
    .map(m => MUSCLE_MAP[m.toLowerCase()] || m)
    .filter(Boolean);
  const instructions = (exercise.instructions || []).join('; ');
  const metValue = MET_MAP[category]?.[difficulty] || 3.5;
  // Store ALL image URLs from the repo - convert relative paths to full CDN URLs
  // Repo stores: "3_4_Sit-Up/0.jpg" → we convert to full URL
  const CDN_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/images/';
  const imageUrls = (exercise.images || [])
    .filter(Boolean)
    .map(path => path.startsWith('http') ? path : CDN_BASE + path);
  const primaryImage = imageUrls[0] || null;

  return {
    id,
    name: exercise.name,
    primary_muscle: primaryMuscle,
    secondary_muscles: secondaryMuscles.join(', '),
    equipment,
    difficulty,
    category,
    met_value: metValue,
    instructions,
    image_urls: imageUrls,          // All images from the repo
    image_url: primaryImage,         // First/primary image for quick display
    video_url: null,                 // Videos NOT included in the repo - see notes below
  };
}

// ============================================================
// MAIN
// ============================================================
function main() {
  console.log('🏋️  physiq-ai Exercise Importer');
  console.log('================================\n');

  // Check if the input file exists
  if (!fs.existsSync(INPUT_FILE)) {
    console.error('❌ exercises.json not found!');
    console.error(`   Expected at: ${INPUT_FILE}`);
    console.error('\n📋 Steps to fix:');
    console.error('   1. Clone the repo into this directory:');
    console.error('      cd datasets/exercises/');
    console.error('      git clone https://github.com/yuhonas/free-exercise-db.git');
    console.error('   2. Install and build:');
    console.error('      cd free-exercise-db');
    console.error('      npm install');
    console.error('      npm run build');
    console.error('   3. Run this script again:');
    console.error('      node import-free-exercise-db.js');
    process.exit(1);
  }

  // Load and parse
  console.log('📂 Loading exercises.json...');
  const rawData = fs.readFileSync(INPUT_FILE, 'utf8');
  const exercises = JSON.parse(rawData);
  console.log(`   Found ${exercises.length} exercises\n`);

  // Map to our schema
  console.log('🔄 Mapping to physiq-ai schema...');
  const mapped = exercises.map(mapExercise);
  console.log(`   Mapped ${mapped.length} exercises\n`);

  // Generate CSV
  console.log('📄 Generating CSV...');
  const csvHeaders = 'name,primary_muscle,secondary_muscles,equipment,difficulty,category,met_value,instructions,image_urls';
  const csvRows = mapped.map(ex => {
    return [
      `"${ex.name.replace(/"/g, '""')}"`,
      ex.primary_muscle,
      `"${ex.secondary_muscles}"`,
      ex.equipment,
      ex.difficulty,
      ex.category,
      ex.met_value,
      `"${ex.instructions.replace(/"/g, '""')}"`,
      `"${(ex.image_urls || []).join('|')}"`,
    ].join(',');
  });
  const csv = [csvHeaders, ...csvRows].join('\n');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'exercises-database.csv'), csv);
  console.log('   ✅ exercises-database.csv\n');

  // Generate JSON
  console.log('📋 Generating JSON...');
  const jsonData = {
    description: 'Exercise database sourced from yuhonas/free-exercise-db (public domain). 800+ exercises with muscles, equipment, and instructions.',
    source: 'https://github.com/yuhonas/free-exercise-db',
    license: 'Public Domain',
    total_exercises: mapped.length,
    exercises: mapped,
  };
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'exercises-database.json'),
    JSON.stringify(jsonData, null, 2)
  );
  console.log('   ✅ exercises-database.json\n');

  // Generate SQL insert statements for Supabase
  console.log('🗃️  Generating SQL insert statements...');
  const sqlCreateTable = `-- physiq-ai Exercise Table & Data Import
-- Source: yuhonas/free-exercise-db (Public Domain)
-- Generated: ${new Date().toISOString()}

-- Step 1: Create the exercises table
CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  equipment VARCHAR(20) NOT NULL CHECK (equipment IN ('none', 'dumbbell', 'barbell', 'resistance_band', 'machine', 'cable')),
  muscle_groups TEXT[] NOT NULL DEFAULT '{}',
  instructions TEXT[] NOT NULL DEFAULT '{}',
  image_urls TEXT[] NOT NULL DEFAULT '{}',
  video_url VARCHAR(500),
  met_value DECIMAL(4,1),
  category VARCHAR(20) CHECK (category IN ('strength', 'cardio', 'flexibility', 'balance')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Step 2: Enable RLS
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;

-- Step 3: Allow anyone to view exercises (reference data)
CREATE POLICY "Anyone can view exercises"
  ON exercises FOR SELECT
  USING (TRUE);

-- Step 4: Insert exercise data (id auto-generated as UUID)
`;
  const sqlInserts = mapped.map(ex => {
    const muscles = [ex.primary_muscle, ...ex.secondary_muscles.split(', ').filter(Boolean)];
    const muscleArray = `ARRAY['${muscles.map(m => m.replace(/'/g, "''")).join("', '")}']`;
    const instructionItems = (ex.instructions || '').split('; ').filter(Boolean);
    const instructionArray = instructionItems.length > 0
      ? `ARRAY['${instructionItems.map(i => i.replace(/'/g, "''")).join("', '")}']`
      : 'ARRAY[]::TEXT[]';
    const imageUrlArray = (ex.image_urls || []).length > 0
      ? `ARRAY['${ex.image_urls.map(u => u.replace(/'/g, "''")).join("', '")}']`
      : 'ARRAY[]::TEXT[]';
    const metValue = ex.met_value || 'NULL';
    const category = ex.category || 'NULL';
    return `INSERT INTO exercises (name, description, difficulty, equipment, muscle_groups, instructions, image_urls, met_value, category) VALUES ('${ex.name.replace(/'/g, "''")}', NULL, '${ex.difficulty}', '${ex.equipment}', ${muscleArray}, ${instructionArray}, ${imageUrlArray}, ${metValue}, '${category}');`;
  });
  const sqlFile = sqlCreateTable + '\n' + sqlInserts.join('\n');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'exercises-seed.sql'), sqlFile);
  console.log('   ✅ exercises-seed.sql\n');

  // Summary stats
  console.log('📊 Summary:');
  const byEquipment = {};
  const byDifficulty = {};
  const byMuscle = {};
  mapped.forEach(ex => {
    byEquipment[ex.equipment] = (byEquipment[ex.equipment] || 0) + 1;
    byDifficulty[ex.difficulty] = (byDifficulty[ex.difficulty] || 0) + 1;
    byMuscle[ex.primary_muscle] = (byMuscle[ex.primary_muscle] || 0) + 1;
  });

  console.log('\n   By Equipment:');
  Object.entries(byEquipment).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`     ${k}: ${v}`));
  console.log('\n   By Difficulty:');
  Object.entries(byDifficulty).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`     ${k}: ${v}`));
  console.log('\n   By Primary Muscle:');
  Object.entries(byMuscle).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`     ${k}: ${v}`));

  console.log('\n✅ Import complete!');
  console.log('\n📋 Next steps:');
  console.log('   1. Review the generated files');
  console.log('   2. Import CSV or run SQL in Supabase');
  console.log('   3. Copy exercises-database.json to src/lib/constants/ in your Next.js project');
}

main();
