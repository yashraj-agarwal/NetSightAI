Write-Host "Starting Databases (Docker)..." -ForegroundColor Cyan
docker-compose up -d

Write-Host "Starting all services in this terminal..." -ForegroundColor Green
npx concurrently -n "API,Web,Processor,Agent" -c "bgBlue.bold,bgGreen.bold,bgYellow.bold,bgMagenta.bold" `
    "cd backend && venv\Scripts\uvicorn app.main:app --reload" `
    "cd frontend && npm run dev" `
    "cd backend && venv\Scripts\python app\processor\main.py" `
    "cd backend && venv\Scripts\python app\agent\main.py"
