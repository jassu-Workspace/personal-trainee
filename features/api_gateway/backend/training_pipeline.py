import os
import polars as pl
import numpy as np
from supabase import create_client, Client
from dotenv import load_dotenv

# Import our dedicated individual models
from models.weight_trend_model import WeightTrendModel
from models.strength_curve_model import StrengthCurveModel
from models.food_consistency_model import FoodConsistencyModel

load_dotenv()
supabase: Client = create_client(
    os.getenv("SUPABASE_URL", "https://xyz.supabase.co"),
    os.getenv("SUPABASE_SERVICE_ROLE_KEY", "key")
)

def fetch_weight_data() -> pl.DataFrame:
    # Simulating data fetch from Supabase
    data = []
    for i in range(60):
        data.append({
            "user_id": "mock-user-123",
            "date": f"2026-07-{str(i%30+1).zfill(2)}",
            "weight_kg": 85.0 - (i * 0.05) + (np.random.rand() * 1.2 - 0.6)
        })
    return pl.DataFrame(data)

def fetch_strength_data() -> pl.DataFrame:
    # Simulating lifting data
    return pl.DataFrame({
        "user_id": ["mock-user-123"] * 7,
        "exercise": ["bench_press"] * 7,
        "day_number": [1, 10, 20, 30, 45, 60, 90],
        "weight_kg": [80, 85, 85, 90, 95, 100, 105],
        "reps": [5, 5, 6, 4, 5, 4, 3]
    })

def fetch_food_data() -> list:
    # Simulating historical food baskets
    return [
        ["chicken breast", "rice", "broccoli", "whey protein"],
        ["chicken breast", "sweet potato", "spinach", "eggs"],
        ["steak", "rice", "asparagus", "protein shake"]
    ]

def run_airflow_pipeline():
    print("--- Starting ML Training Pipeline ---")
    
    # Initialize OOP Models
    weight_model = WeightTrendModel()
    strength_model = StrengthCurveModel()
    food_model = FoodConsistencyModel()

    # 1. Train Weight Volatility Model (Polars)
    print("Training Model 1: Weight Trends...")
    weight_df = fetch_weight_data()
    volatility_profiles = weight_model.train_volatility_bounds(weight_df)
    
    # 2. Train Strength Curve Model (Scikit-Learn)
    print("Training Model 2: Strength Curves...")
    strength_df = fetch_strength_data()
    strength_profiles = strength_model.train_performance_curve(strength_df)
    
    # 3. Train Food Consistency Model (Sentence-Transformers)
    print("Training Model 3: Food Consistency...")
    historical_baskets = fetch_food_data()
    food_centroid = food_model.train_basket_centroid(historical_baskets)
    
    # 4. Save Aggregated Profiles to Supabase
    print("Saving trained profiles to Database...")
    records = volatility_profiles.to_dicts()
    for record in records:
        uid = record["user_id"]
        s_prof = strength_profiles.get(uid, {}).get("bench_press", {})
        
        supabase.table("user_ml_profiles").upsert({
            "user_id": uid,
            "iqr_q1": record["iqr_q1"],
            "iqr_q3": record["iqr_q3"],
            "last_weight": record["last_weight"],
            "regr_slope": s_prof.get("regr_slope", 0),
            "regr_intercept": s_prof.get("regr_intercept", 0),
            "std_dev": s_prof.get("std_dev", 2.0),
            "basket_centroid": food_centroid.tolist()
        }).execute()
        
    print("--- Pipeline Complete ---")

if __name__ == "__main__":
    run_airflow_pipeline()
