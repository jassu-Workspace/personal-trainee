from fastapi import FastAPI, Request, Response, HTTPException
import httpx

app = FastAPI(title="API Gateway")

# Mock internal service URLs
SERVICES = {
    "profile": "http://localhost:8001",
    "leaderboard": "http://localhost:8002",
}

@app.api_route("/api/{service}/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH"])
async def route_request(service: str, path: str, request: Request):
    """
    Routes incoming requests to the appropriate backend service based on the service path parameter.
    For example: 
    /api/profile/user/123 -> forwards to http://localhost:8001/api/profile/user/123
    /api/leaderboard/top -> forwards to http://localhost:8002/api/leaderboard/top
    """
    if service not in SERVICES:
        raise HTTPException(status_code=404, detail=f"Service '{service}' not found in gateway.")
    
    service_url = SERVICES[service]
    target_url = f"{service_url}/api/{service}/{path}"
    
    # Forward the request using httpx (in a real app, use an async client with connection pooling)
    async with httpx.AsyncClient() as client:
        try:
            body = await request.body()
            
            # Filter headers (e.g., exclude Host header to avoid conflicts)
            headers = dict(request.headers)
            headers.pop("host", None)
            
            response = await client.request(
                method=request.method,
                url=target_url,
                headers=headers,
                content=body,
                params=request.query_params
            )
            
            # Return the response directly
            return Response(
                content=response.content,
                status_code=response.status_code,
                headers=dict(response.headers)
            )
            
        except httpx.RequestError as exc:
            raise HTTPException(status_code=503, detail=f"Error communicating with internal service: {exc}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
