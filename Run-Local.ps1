# Run-Local.ps1
# This script starts the application locally by opening separate PowerShell windows
# for the API Gateway, ML Backend, and the Frontend (Expo).

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host " Starting Application Locally (No Docker) " -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

$basePath = (Get-Item -Path ".\").FullName
$backendPath = Join-Path $basePath "features\api_gateway\backend"

# Use the project-specific virtual environment
$venvPython = Join-Path $backendPath ".venv\Scripts\python.exe"

# Install Backend Dependencies
Write-Host "Verifying backend dependencies..." -ForegroundColor Yellow
& $venvPython -m pip install -r "$backendPath\requirements.txt" | Out-Null


# Start API Gateway
Write-Host "Starting API Gateway on port 8000..." -ForegroundColor Yellow
$gwCmd = "`$env:REDIS_URL='redis://localhost:6379'; cd '$backendPath'; & '.\.venv\Scripts\python.exe' -m uvicorn gateway:app --host 0.0.0.0 --port 8000 --reload"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $gwCmd

# Start ML Backend
Write-Host "Starting ML Backend on port 8001..." -ForegroundColor Yellow
$mlCmd = "`$env:REDIS_URL='redis://localhost:6379'; cd '$backendPath'; & '.\.venv\Scripts\python.exe' -m uvicorn main:app --host 0.0.0.0 --port 8001 --reload"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $mlCmd

# Start Frontend
Write-Host "Starting Frontend (Expo Web) in CMD..." -ForegroundColor Yellow
$feCmd = "cd /d `"$basePath`" && npm run web"
Start-Process cmd -ArgumentList "/k", $feCmd

# Wait for services to spin up
Write-Host "Waiting 15 seconds for services to initialize..." -ForegroundColor Green
Start-Sleep -Seconds 15

# Open Frontend in Browser
$url = "http://localhost:8081"
Write-Host "Opening browser at $url" -ForegroundColor Green
Start-Process $url

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host " All services have been launched in separate windows." -ForegroundColor Green
Write-Host " Note: If your backend relies on Redis, please make sure Redis is running locally on port 6379." -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Cyan
