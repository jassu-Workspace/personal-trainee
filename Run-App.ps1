# Run-App.ps1
# This script starts the entire application (Frontend, API Gateway, ML Backend, and Redis)
# using Docker Compose and opens the frontend in your default web browser.

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host " Starting Application via Docker Compose " -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# Check if docker-compose is available
if (!(Get-Command docker-compose -ErrorAction SilentlyContinue)) {
    Write-Host "Error: docker-compose is not recognized. Please make sure Docker Desktop is installed and running." -ForegroundColor Red
    exit 1
}

# Start the services in detached mode
Write-Host "`n[1/3] Building and starting services..." -ForegroundColor Yellow
docker-compose up -d --build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to start Docker containers." -ForegroundColor Red
    exit $LASTEXITCODE
}

# Give the services a moment to initialize
Write-Host "`n[2/3] Waiting for services to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 15

# Open the frontend in the default browser
$url = "http://localhost:3000"
Write-Host "`n[3/3] Opening browser at $url..." -ForegroundColor Green
Start-Process $url

Write-Host "`n=========================================" -ForegroundColor Cyan
Write-Host " Application is now running in the background." -ForegroundColor Green
Write-Host " Frontend: http://localhost:3000" -ForegroundColor Gray
Write-Host " API Gateway: http://localhost:8000" -ForegroundColor Gray
Write-Host " ML Backend: http://localhost:8001" -ForegroundColor Gray
Write-Host "`n To view logs, run: docker-compose logs -f" -ForegroundColor Yellow
Write-Host " To stop the app, run: docker-compose down" -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Cyan
