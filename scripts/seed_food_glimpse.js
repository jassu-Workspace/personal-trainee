require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// ponytail: Bare minimum CSV parsing to give you the glimpse you wanted without a heavy ETL pipeline -> Upgrade to true data pipeline when you have a million users.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase env variables.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedData() {
  console.log("Reading indian_food_101.csv...");
  const data = fs.readFileSync('./datasets/food/indian_food_101.csv', 'utf-8');
  
  // Quick and dirty CSV split respecting quotes (lazy mode)
  const lines = data.split('\n').slice(1).filter(l => l.trim() !== '');
  
  const formattedData = lines.map(line => {
    // Regex to split by comma except inside quotes
    const regex = /,(?=(?:(?:[^"]*"){2})*[^"]*$)/;
    const parts = line.split(regex).map(p => p.replace(/(^"|"$)/g, '').trim());
    
    return {
      name: parts[0] || 'Unknown',
      ingredients: parts[1] || '',
      diet: parts[2] || '',
      prep_time: parseInt(parts[3]) || 0,
      cook_time: parseInt(parts[4]) || 0,
      flavor_profile: parts[5] || '',
      course: parts[6] || '',
    };
  });

  console.log(`Parsed ${formattedData.length} items. Uploading to Supabase...`);

  // Insert in batches of 100
  for (let i = 0; i < formattedData.length; i += 100) {
    const batch = formattedData.slice(i, i + 100);
    const { error } = await supabase.from('food_items').insert(batch);
    if (error) {
      console.error("Error inserting batch:", error);
    } else {
      console.log(`Inserted batch ${i / 100 + 1}`);
    }
  }
  console.log("Done! You now have a dataset mapped to your database.");
}

seedData();
