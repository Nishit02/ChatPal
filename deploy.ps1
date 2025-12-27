# ChatPal Deployment Script
# This script helps you prepare and deploy your app

Write-Host "🚀 ChatPal Deployment Helper" -ForegroundColor Cyan
Write-Host ""

# Check if .env files exist and warn
if (Test-Path "backend\.env") {
    Write-Host "⚠️  WARNING: backend\.env file found!" -ForegroundColor Yellow
    Write-Host "   Make sure it's in .gitignore (it should be)" -ForegroundColor Yellow
}

if (Test-Path "client\.env") {
    Write-Host "⚠️  WARNING: client\.env file found!" -ForegroundColor Yellow
    Write-Host "   Make sure it's in .gitignore (it should be)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Step 1: Adding all files to Git..." -ForegroundColor Green
git add .

Write-Host ""
Write-Host "📝 Step 2: Creating commit..." -ForegroundColor Green
$commitMessage = "Ready for deployment - ChatPal app"
git commit -m $commitMessage

Write-Host ""
Write-Host "✅ Files committed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📤 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Create a GitHub repository at https://github.com/new" -ForegroundColor White
Write-Host "   2. Run these commands:" -ForegroundColor White
Write-Host "      git remote add origin https://github.com/YOUR_USERNAME/chatpal-app.git" -ForegroundColor Gray
Write-Host "      git branch -M main" -ForegroundColor Gray
Write-Host "      git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "   3. Then follow DEPLOY_NOW.md for Railway deployment" -ForegroundColor White
Write-Host ""
Write-Host "💡 Tip: Read DEPLOY_NOW.md for complete step-by-step guide!" -ForegroundColor Yellow

