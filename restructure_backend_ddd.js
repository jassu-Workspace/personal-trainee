const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname);

// Move ML Models to their respective domains
const mlMoves = [
  { old: 'ml_service/models/weight_trend_model.py', new: 'features/dashboard/ml/weight_trend_model.py' },
  { old: 'ml_service/models/strength_curve_model.py', new: 'features/workouts/ml/strength_curve_model.py' },
  { old: 'ml_service/models/food_consistency_model.py', new: 'features/nutrition/ml/food_consistency_model.py' },
  { old: 'ml_service/main.py', new: 'features/api_gateway/backend/main.py' }, // Gateway router
  { old: 'ml_service/training_pipeline.py', new: 'features/api_gateway/backend/training_pipeline.py' },
];

mlMoves.forEach(move => {
  const oldPath = path.join(projectRoot, move.old);
  const newPath = path.join(projectRoot, move.new);
  
  if (fs.existsSync(oldPath)) {
    // Ensure new dir exists
    const newDir = path.dirname(newPath);
    if (!fs.existsSync(newDir)) fs.mkdirSync(newDir, { recursive: true });
    
    fs.renameSync(oldPath, newPath);
    console.log(`Moved ${path.basename(move.old)} -> ${move.new}`);
  }
});

console.log("Backend Domain-Driven Restructuring Complete!");
