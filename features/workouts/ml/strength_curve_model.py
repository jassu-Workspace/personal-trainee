import numpy as np
import polars as pl
from sklearn.linear_model import LinearRegression

class StrengthCurveModel:
    """
    Model 2: Strength Performance Curve Model
    Purpose: Detect impossibly fast strength gains by plotting historical 1RM progress.
    """

    def _calculate_1rm(self, weight: float, reps: int) -> float:
        """Epley Formula to normalize lifting data."""
        return weight * (1.0 + (reps / 30.0))

    def train_performance_curve(self, df: pl.DataFrame) -> dict:
        """
        Trains the Linear Regression model on 90 days of lifting history.
        Requires DataFrame with 'user_id', 'exercise', 'weight_kg', 'reps', 'day_number'.
        """
        # Calculate theoretical 1RM for all historical sets
        df = df.with_columns(
            est_1rm=(pl.col("weight_kg") * (1.0 + (pl.col("reps") / 30.0)))
        )

        user_profiles = {}
        
        # Group by user and exercise to train individual curves
        for (user_id, exercise), group_df in df.group_by(["user_id", "exercise"]):
            if len(group_df) < 5:
                continue # Not enough data points to plot a regression curve

            X = group_df["day_number"].to_numpy().reshape(-1, 1)
            y = group_df["est_1rm"].to_numpy()

            model = LinearRegression()
            model.fit(X, y)

            predictions = model.predict(X)
            std_dev = np.std(y - predictions)

            if user_id not in user_profiles:
                user_profiles[user_id] = {}
                
            user_profiles[user_id][exercise] = {
                "regr_slope": float(model.coef_[0]),
                "regr_intercept": float(model.intercept_),
                "std_dev": float(std_dev)
            }
            
        return user_profiles

    def predict_anomaly(self, new_weight: float, new_reps: int, days_since_start: int, profile: dict) -> dict:
        """
        Inference method to calculate Z-Score of a newly logged workout set.
        """
        slope = profile.get("regr_slope")
        intercept = profile.get("regr_intercept")
        std_dev = profile.get("std_dev", 2.0)

        if slope is None or intercept is None:
            return {"is_anomaly": False, "score": 0.0, "message": "Insufficient historical data to verify."}

        est_1rm = self._calculate_1rm(new_weight, new_reps)
        
        # Predict the 1RM the user SHOULD be at today
        projected_1rm = (slope * days_since_start) + intercept
        
        # Calculate how many standard deviations away they are (Z-Score)
        # Avoid division by zero
        if std_dev < 0.1: std_dev = 0.1 
        z_score = abs(est_1rm - projected_1rm) / std_dev
        
        # Standard anomaly threshold is > 3 Standard Deviations
        is_anomaly = z_score > 3.0

        return {
            "is_anomaly": bool(is_anomaly),
            "score": round(z_score, 2),
            "projected_1rm": round(projected_1rm, 1),
            "est_1rm": round(est_1rm, 1),
            "message": "Anomaly Detected: Impossible strength gain." if is_anomaly else "Verified."
        }
