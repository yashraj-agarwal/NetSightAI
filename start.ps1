Write-Host "Starting NetSight AI..." -ForegroundColor Green

Write-Host "Starting Databases (Docker)..." -ForegroundColor Cyan
docker-compose up -d

Write-Host "Starting FastAPI Backend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; .\venv\Scripts\activate; uvicorn app.main:app --reload"

Write-Host "Starting React Frontend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "Starting Telemetry Processor..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; .\venv\Scripts\activate; python app\processor\main.py"

Write-Host "Starting Monitoring Agent..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; .\venv\Scripts\activate; python app\agent\main.py"

Write-Host "All services started in separate windows!" -ForegroundColor Green
