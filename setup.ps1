# Quick Setup Script for Nova AI

Write-Host "🚀 Setting up Nova AI..." -ForegroundColor Cyan

# Install root dependencies
Write-Host "`n📦 Installing root dependencies..." -ForegroundColor Yellow
npm install

# Setup Backend
Write-Host "`n📦 Setting up backend..." -ForegroundColor Yellow
Set-Location backend
npm install

if (-Not (Test-Path .env)) {
    Write-Host "📝 Creating backend .env file..." -ForegroundColor Green
    Copy-Item .env.example .env
    Write-Host "⚠️  Please edit backend/.env and add your API keys!" -ForegroundColor Red
}

Set-Location ..

# Setup Frontend
Write-Host "`n📦 Setting up frontend..." -ForegroundColor Yellow
Set-Location frontend
npm install

if (-Not (Test-Path .env)) {
    Write-Host "📝 Creating frontend .env file..." -ForegroundColor Green
    Copy-Item .env.example .env
}

Set-Location ..

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Edit backend/.env and add your API keys" -ForegroundColor White
Write-Host "2. Run 'npm run dev' to start both frontend and backend" -ForegroundColor White
Write-Host "3. Open http://localhost:5173 in your browser" -ForegroundColor White
