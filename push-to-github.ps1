# Push to GitHub Script
# This will prompt you for your GitHub Personal Access Token

Write-Host ""
Write-Host "🔐 GitHub Authentication Required" -ForegroundColor Yellow
Write-Host ""
Write-Host "You need a Personal Access Token to push code." -ForegroundColor White
Write-Host ""
Write-Host "📝 Steps:" -ForegroundColor Cyan
Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor White
Write-Host "2. Click 'Generate new token' → 'Generate new token (classic)'" -ForegroundColor White
Write-Host "3. Name it: chatpal-deploy" -ForegroundColor White
Write-Host "4. Check 'repo' scope" -ForegroundColor White
Write-Host "5. Click 'Generate token'" -ForegroundColor White
Write-Host "6. Copy the token" -ForegroundColor White
Write-Host ""
Write-Host "Then run this command:" -ForegroundColor Cyan
Write-Host "git push https://YOUR_TOKEN@github.com/pilka022/chatpal-app.git main" -ForegroundColor Gray
Write-Host ""
Write-Host "Or use GitHub Desktop (easier):" -ForegroundColor Yellow
Write-Host "1. Download: https://desktop.github.com/" -ForegroundColor White
Write-Host "2. Sign in with your GitHub account" -ForegroundColor White
Write-Host "3. Add local repository" -ForegroundColor White
Write-Host "4. Click 'Publish repository'" -ForegroundColor White
Write-Host ""

