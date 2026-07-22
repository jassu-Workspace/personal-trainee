import numpy as np
from sentence_transformers import SentenceTransformer

class FoodConsistencyModel:
    """
    Model 3: Food Logging Consistency Model
    Purpose: To identify users mis-logging food intake by comparing stated macros to semantic food choices.
    """

    def __init__(self, model_name='all-MiniLM-L6-v2'):
        # Lazy loading the transformer model so it doesn't crash initialization
        # if the user hasn't downloaded weights yet.
        self.model_name = model_name
        self._embedder = None

    @property
    def embedder(self):
        if self._embedder is None:
            self._embedder = SentenceTransformer(self.model_name)
        return self._embedder

    def generate_food_basket_vector(self, food_items: list[str]) -> np.ndarray:
        """
        Takes a list of food names logged in a day, concatenates them, 
        and generates a semantic vector embedding representing the 'Diet Basket'.
        """
        if not food_items:
            return np.zeros(384) # Default dimension for all-MiniLM-L6-v2
            
        basket_string = ", ".join(food_items)
        vector = self.embedder.encode(basket_string, normalize_embeddings=True)
        return vector

    def train_basket_centroid(self, historical_baskets: list[list[str]]) -> np.ndarray:
        """
        Offline Step (Airflow): Averages the vectors of the last 30 days of eating habits
        to compute a 'Centroid' representing their standard diet profile.
        """
        if not historical_baskets:
             return np.zeros(384)
             
        vectors = []
        for basket in historical_baskets:
            vectors.append(self.generate_food_basket_vector(basket))
            
        centroid = np.mean(vectors, axis=0)
        # Normalize the centroid
        return centroid / np.linalg.norm(centroid)

    def predict_anomaly(self, today_foods: list[str], logged_macros: dict, historical_centroid: np.ndarray) -> dict:
        """
        Inference Step (FastAPI): Compares today's food vector to their historical centroid using Cosine Similarity.
        """
        if not today_foods or np.all(historical_centroid == 0):
             return {"is_anomaly": False, "score": 1.0, "message": "Baseline not established."}
             
        today_vector = self.generate_food_basket_vector(today_foods)
        
        # Calculate Cosine Similarity
        similarity = np.dot(today_vector, historical_centroid)
        
        is_anomaly = False
        message = "Verified."
        
        # Example Anomaly Rule:
        # If they ate something completely uncharacteristic (similarity < 0.4) 
        # BUT logged exceptionally high protein, flag it.
        if similarity < 0.4 and logged_macros.get("protein_g", 0) > 180:
            is_anomaly = True
            message = "Anomaly: Uncharacteristic food basket contradicts high protein macro log."
            
        return {
            "is_anomaly": bool(is_anomaly),
            "score": round(float(similarity), 3),
            "message": message,
            "vector": today_vector.tolist()
        }
