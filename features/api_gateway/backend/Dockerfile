FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY features/api_gateway/backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Create models directory and copy ML models from respective feature folders
RUN mkdir -p /app/models
COPY features/dashboard/ml/ /app/models/
COPY features/workouts/ml/ /app/models/
COPY features/nutrition/ml/ /app/models/

# Ensure models directory is a Python package
RUN touch /app/models/__init__.py

# Copy the API Gateway and ML backend scripts
COPY features/api_gateway/backend/ /app/

EXPOSE 8000

# Default to running the API gateway
CMD ["uvicorn", "gateway:app", "--host", "0.0.0.0", "--port", "8000"]
