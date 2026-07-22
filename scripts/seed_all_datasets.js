const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// ponytail: Using a single JSONB table for all datasets -> Upgrade to normalized tables per dataset when query performance becomes an issue.
const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
);

async function createTableIfNotExists() {
  // We can't run DDL via JS client easily without rpc, so we will tell the user to run the SQL manually.
  console.log("Make sure you run the SQL to create `raw_datasets` first.");
}

function parseCSVLine(line) {
  const regex = /,(?=(?:(?:[^"]*"){2})*[^"]*$)/;
  return line.split(regex).map(p => p.replace(/(^"|"$)/g, '').trim());
}

async function processFile(filePath) {
  const stat = fs.statSync(filePath);
  if (stat.size > 10 * 1024 * 1024) {
    console.log(`Skipping ${filePath} (ponytail: >10MB, use a stream parser for prod)`);
    return;
  }

  const category = filePath.includes('exercise') ? 'exercise' : 'food';
  const sourceName = path.basename(filePath);
  const data = [];

  if (filePath.endsWith('.csv')) {
    const lines = fs.readFileSync(filePath, 'utf-8').split('\n').filter(l => l.trim() !== '');
    if (lines.length < 2) return;
    
    const headers = parseCSVLine(lines[0]);
    for (let i = 1; i < lines.length; i++) {
      const parts = parseCSVLine(lines[i]);
      const obj = {};
      headers.forEach((h, idx) => { obj[h || `col_${idx}`] = parts[idx]; });
      data.push({ source_file: sourceName, category, payload: obj });
    }
  } else if (filePath.endsWith('.json')) {
    try {
      const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      const arr = Array.isArray(content) ? content : [content];
      arr.forEach(item => {
        data.push({ source_file: sourceName, category, payload: item });
      });
    } catch (e) {
      console.log(`Skipping invalid JSON: ${filePath}`);
    }
  }

  if (data.length > 0) {
    console.log(`Uploading ${data.length} records from ${sourceName}...`);
    // Insert in batches
    for (let i = 0; i < data.length; i += 100) {
      await supabase.from('raw_datasets').insert(data.slice(i, i + 100));
    }
  }
}

function findFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      findFiles(fullPath, fileList);
    } else if (fullPath.endsWith('.csv') || fullPath.endsWith('.json')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

async function run() {
  await createTableIfNotExists();
  const files = findFiles(path.join(__dirname, '../datasets'));
  console.log(`Found ${files.length} dataset files.`);
  
  for (const file of files) {
    await processFile(file);
  }
  console.log("All datasets mapped!");
}

run();
