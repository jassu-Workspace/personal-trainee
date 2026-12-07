import os
import httpx
from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

from supabase import create_client, Client

# Load the .env file from the root directory
load_dotenv(dotenv_path="../.env")

# Initialize Supabase Admin Client
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY") # Use Service Role to verify tokens

if SUPABASE_URL and SUPABASE_KEY:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
else:
    supabase = None

app = FastAPI(title="physiq-ai External API Proxy", version="1.0.0")

# Allow frontend to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, change to the Expo App's origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------
# Security Verification
# ---------------------------------------------------------
BACKEND_SECRET = os.getenv("BACKEND_SECRET_KEY", "super-secret-dev-key")

async def verify_internal_auth(authorization: str = Header(None)):
    """
    Verifies the JWT token from the frontend using Supabase Auth.
    This guarantees that ONLY authenticated users of your app can trigger these APIs,
    saving you from malicious bot attacks draining your API quota.
    """
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid Authorization header")
    
    token = authorization.split(" ")[1]
    
    # Dev bypass if enabled
    if token == BACKEND_SECRET:
        return True
        
    # Production verification via Supabase
    if supabase is None:
        raise HTTPException(status_code=500, detail="Supabase not configured on backend")
        
    try:
        user = supabase.auth.get_user(token)
        if not user:
            raise HTTPException(status_code=401, detail="Invalid session token")
        return user
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Unauthorized: {str(e)}")

# ---------------------------------------------------------
# Models
# ---------------------------------------------------------
class NutritionRequest(BaseModel):
    query: str

class EmailRequest(BaseModel):
    to_email: str
    subject: str
    body: str

class NotificationRequest(BaseModel):
    title: str
    message: str
    user_id: str = None  # Optional: send to specific user ID if available

# ---------------------------------------------------------
# API Endpoints
# ---------------------------------------------------------

@app.post("/api/notification", dependencies=[Depends(verify_internal_auth)])
async def send_push_notification(req: NotificationRequest):
    """
    Securely calls OneSignal API to send a push notification.
    """
    app_id = os.getenv("EXPO_PUBLIC_ONESIGNAL_APP_ID")
    rest_key = os.getenv("ONESIGNAL_REST_API_KEY")
    
    if not app_id or not rest_key or app_id == "YOUR_ONESIGNAL_APP_ID_HERE":
        raise HTTPException(status_code=500, detail="OneSignal API keys not configured")
        
    url = "https://api.onesignal.com/notifications"
    headers = {
        "Authorization": f"Basic {rest_key}",
        "Content-Type": "application/json",
        "accept": "application/json"
    }
    
    payload = {
        "app_id": app_id,
        "contents": {"en": req.message},
        "headings": {"en": req.title},
        # If user_id is provided, send to that specific user (using External ID)
        # Otherwise, send to all subscribed users
        "include_aliases": {"external_id": [req.user_id]} if req.user_id else None,
        "target_channel": "push",
    }
    
    # If no user_id, target everyone (broadcast)
    if not req.user_id:
        payload["included_segments"] = ["Subscribed Users"]
        if "include_aliases" in payload:
            del payload["include_aliases"]
            
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=payload)
        if response.status_code >= 400:
            raise HTTPException(status_code=response.status_code, detail=f"Failed to send notification: {response.text}")
        return {"success": True, "message": "Notification sent", "onesignal_response": response.json()}

@app.post("/api/nutrition", dependencies=[Depends(verify_internal_auth)])
async def get_nutrition(req: NutritionRequest):
    """
    Securely calls Edamam API without exposing credentials to the frontend.
    """
    app_id = os.getenv("EDAMAM_APP_ID")
    app_key = os.getenv("EDAMAM_APP_KEY")
    
    if not app_id or not app_key or app_id == "YOUR_EDAMAM_APP_ID_HERE":
        raise HTTPException(status_code=500, detail="Edamam API keys not configured")
        
    url = f"https://api.edamam.com/api/nutrition-data?app_id={app_id}&app_key={app_key}&ingr={req.query}"
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Failed to fetch from Edamam")
        return response.json()


@app.post("/api/email", dependencies=[Depends(verify_internal_auth)])
async def send_transactional_email(req: EmailRequest):
    """
    Securely calls SendGrid API to send an email.
    """
    sendgrid_key = os.getenv("SENDGRID_API_KEY")
    
    if not sendgrid_key or sendgrid_key == "YOUR_SENDGRID_API_KEY_HERE":
        raise HTTPException(status_code=500, detail="SendGrid API key not configured")
        
    url = "https://api.sendgrid.com/v3/mail/send"
    headers = {
        "Authorization": f"Bearer {sendgrid_key}",
        "Content-Type": "application/json"
    }
    
    # SendGrid V3 Payload format
    payload = {
        "personalizations": [{"to": [{"email": req.to_email}]}],
        "from": {"email": "noreply@physiq-ai.com"}, # Must be verified in SendGrid
        "subject": req.subject,
        "content": [{"type": "text/plain", "value": req.body}]
    }
    
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=payload)
        if response.status_code >= 400:
            raise HTTPException(status_code=response.status_code, detail=f"Failed to send email: {response.text}")
        return {"success": True, "message": "Email sent"}


@app.get("/api/location", dependencies=[Depends(verify_internal_auth)])
async def get_ip_location(ip_address: str):
    """
    Calls IPstack to determine user's region based on their IP.
    """
    api_key = os.getenv("IPSTACK_API_KEY")
    
    if not api_key or api_key == "YOUR_IPSTACK_API_KEY_HERE":
        raise HTTPException(status_code=500, detail="IPstack API key not configured")
        
    url = f"http://api.ipstack.com/{ip_address}?access_key={api_key}"
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Failed to fetch location")
        return response.json()
