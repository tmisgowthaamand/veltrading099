# PowerShell script to start the backend server

Write-Host "🚀 Starting Vel Cart & Co Backend Server..." -ForegroundColor Cyan
Write-Host ""

# Check if node_modules exists
if (-Not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Check if .env exists
if (-Not (Test-Path ".env")) {
    Write-Host "⚠️  Warning: .env file not found!" -ForegroundColor Red
    Write-Host "📝 Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Please update .env with your MongoDB credentials" -ForegroundColor Green
    Write-Host ""
}

# Start the server
Write-Host "🌟 Starting development server..." -ForegroundColor Green
Write-Host ""
npm run dev
