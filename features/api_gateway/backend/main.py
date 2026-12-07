import os
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from supabase import create_client, Client
from dotenv import load_dotenv

import sys
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')))

# Import our dedicated individual models from their respective features
from features.dashboard.ml.weight_trend_model import WeightTrendModel
from features.workouts.ml.strength_curve_model import StrengthCurveModel
from features.nutrition.ml.food_consistency_model import FoodConsistencyModel

load_dotenv()
supabase: Client = create_client(
    os.getenv("SUPABASE_URL", "https://xyz.supabase.co"),
    os.getenv("SUPABASE_SERVICE_ROLE_KEY", "key")
)

app = FastAPI(title="Physiq AI Inference Engine")

# Initialize Model Classes
weight_model = WeightTrendModel()
strength_model = StrengthCurveModel()
food_model = FoodConsistencyModel()

# Request Schemas
class WeightLog(BaseModel): user_id: str; weight_kg: float
class StrengthLog(BaseModel): user_id: str; exercise: str; weight_kg: float; reps: int; days_since_start: int = 45
class FoodLog(BaseModel): user_id: str; food_items: List[str]; protein_g: int; carbs_g: int; fat_g: int

@app.post("/predict/weight")
async def predict_weight(log: WeightLog):
    # Fetch user's trained profile parameters from Supabase
    res = supabase.table("user_ml_profiles").select("*").eq("user_id", log.user_id).execute()
    profile = res.data[0] if res.data else {}
    
    # Run Inference
    return weight_model.predict_anomaly(log.weight_kg, profile)

@app.post("/predict/strength")
async def predict_strength(log: StrengthLog):
    res = supabase.table("user_ml_profiles").select("*").eq("user_id", log.user_id).execute()
    profile = res.data[0] if res.data else {}
    
    return strength_model.predict_anomaly(log.weight_kg, log.reps, log.days_since_start, profile)

@app.post("/predict/food")
async def predict_food(log: FoodLog):
    res = supabase.table("user_ml_profiles").select("basket_centroid").eq("user_id", log.user_id).execute()
    profile = res.data[0] if res.data else {}
    
    centroid = profile.get("basket_centroid")
    import numpy as np
    historical_centroid = np.array(centroid) if centroid else np.zeros(384)
    
    macros = {"protein_g": log.protein_g, "carbs_g": log.carbs_g, "fat_g": log.fat_g}
    return food_model.predict_anomaly(log.food_items, macros, historical_centroid)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
