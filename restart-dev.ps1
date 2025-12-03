# Kill all node processes (stops all dev servers)
Write-Host "Stopping all dev servers..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

# Start fresh dev server
Write-Host "Starting fresh dev server..." -ForegroundColor Green
npm run dev
