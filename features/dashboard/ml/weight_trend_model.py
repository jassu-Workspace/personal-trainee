import polars as pl
from sklearn.linear_model import LinearRegression
import numpy as np

class WeightTrendModel:
    """
    Model 1: Weight Fluctuation & Trend Model
    Purpose: Detect improbable daily weight changes and validate long-term weight trends against caloric intake.
    """

    def __init__(self):
        self.trend_model = LinearRegression()

    def train_volatility_bounds(self, df: pl.DataFrame) -> pl.DataFrame:
        """
        Trains the Volatility model using Interquartile Range (IQR) via Polars.
        Requires a DataFrame with 'user_id', 'date', and 'weight_kg'.
        """
        # Sort and calculate absolute daily weight differences
        df = df.sort(["user_id", "date"])
        df = df.with_columns(
            diff=pl.col("weight_kg").diff().abs().over("user_id")
        ).drop_nulls("diff")

        # Compute IQR (Q1, Q3) for each user
        iqr_df = df.group_by("user_id").agg([
            pl.col("diff").quantile(0.25).alias("iqr_q1"),
            pl.col("diff").quantile(0.75).alias("iqr_q3"),
            pl.col("weight_kg").last().alias("last_weight")
        ])
        
        return iqr_df

    def train_trend_validation(self, df: pl.DataFrame):
        """
        Trains a Linear Regression model to validate if weight loss matches caloric deficit.
        """
        # Group by user to calculate slope of weight loss over time
        # This would require filtering to the last 14-30 days and running Sklearn regression
        pass

    def predict_anomaly(self, new_weight: float, profile: dict) -> dict:
        """
        Inference method to check if a newly logged weight is an anomaly.
        """
        q1 = profile.get("iqr_q1", 0.0)
        q3 = profile.get("iqr_q3", 0.0)
        last_weight = profile.get("last_weight")

        if last_weight is None:
             return {"is_anomaly": False, "score": 0.0, "message": "No baseline established."}

        iqr = q3 - q1
        tolerance_bound = q3 + (1.5 * iqr)
        # Ensure a minimum logical buffer for human weight
        if tolerance_bound < 1.0: tolerance_bound = 1.2 
        
        diff = abs(new_weight - last_weight)
        
        is_anomaly = diff > tolerance_bound
        
        return {
            "is_anomaly": bool(is_anomaly),
            "score": round(diff, 2),
            "threshold": round(tolerance_bound, 2),
            "message": f"Deviation ({diff:.1f}kg) exceeds established ML volatility baseline." if is_anomaly else "Verified."
        }
