# ChatPal Auto-Deployment Script
Write-Host ""
Write-Host "🚀 ChatPal Auto-Deployment Helper" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Generate JWT Secret
Write-Host "🔑 Generating JWT Secret..." -ForegroundColor Green
$jwtSecret = [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
Write-Host "✅ JWT Secret Generated" -ForegroundColor Green
Write-Host ""

# Check Git status
Write-Host "📦 Checking Git status..." -ForegroundColor Green
$gitStatus = git status --porcelain
if ($gitStatus) {
    Write-Host "⚠️  You have uncommitted changes. Committing now..." -ForegroundColor Yellow
    git add .
    git commit -m "Auto-commit before deployment"
} else {
    Write-Host "✅ All changes committed" -ForegroundColor Green
}
Write-Host ""

# Check if remote exists
Write-Host "🔍 Checking Git remote..." -ForegroundColor Green
try {
    $remote = git remote get-url origin 2>$null
    if ($remote) {
        Write-Host "✅ Git remote found: $remote" -ForegroundColor Green
        Write-Host ""
        Write-Host "💡 To push to GitHub, run: git push -u origin main" -ForegroundColor Cyan
    }
} catch {
    Write-Host "⚠️  No Git remote configured" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "📝 To add a remote, run:" -ForegroundColor Cyan
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/chatpal-app.git" -ForegroundColor Gray
}
Write-Host ""

# Create environment variables file
Write-Host "📝 Creating Railway environment variables file..." -ForegroundColor Green
$envLines = @(
    "PORT=5000",
    "NODE_ENV=production",
    "JWT_SECRET=$jwtSecret",
    "",
    "# Optional: MongoDB Atlas (for data persistence)",
    "# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/chatpal?retryWrites=true&w=majority",
    "",
    "# Optional: Cloudinary (for image uploads)",
    "# CLOUDINARY_CLOUD_NAME=your-cloud-name",
    "# CLOUDINARY_API_KEY=your-api-key",
    "# CLOUDINARY_API_SECRET=your-api-secret"
)
$envLines | Out-File -FilePath "railway-env-vars.txt" -Encoding UTF8
Write-Host "✅ Created railway-env-vars.txt" -ForegroundColor Green
Write-Host ""

# Create deployment checklist
Write-Host "📋 Creating deployment checklist..." -ForegroundColor Green
$checklistLines = @(
    "# Deployment Checklist",
    "",
    "## Step 1: Push to GitHub",
    "1. Create repository at https://github.com/new",
    "   - Name: chatpal-app",
    "   - Make it PUBLIC",
    "   - Don't initialize with README",
    "2. Run these commands:",
    "   git remote add origin https://github.com/YOUR_USERNAME/chatpal-app.git",
    "   git branch -M main",
    "   git push -u origin main",
    "",
    "## Step 2: Deploy to Railway",
    "1. Go to https://railway.app/",
    "2. Login with GitHub",
    "3. Click New Project then Deploy from GitHub repo",
    "4. Select your chatpal-app repository",
    "5. Go to Variables tab",
    "6. Copy variables from railway-env-vars.txt",
    "7. Go to Settings then Build and Deploy",
    "   - Build Command: cd backend && npm install && cd ../client && npm install && npm run build",
    "   - Start Command: cd backend && npm start",
    "8. Go to Settings then Domains then Generate Domain",
    "9. Wait for deployment (3-5 minutes)",
    "",
    "## Step 3: Test",
    "1. Visit your Railway URL",
    "2. Register a new account",
    "3. Test messaging",
    "",
    "## Your JWT Secret (already in railway-env-vars.txt):",
    $jwtSecret
)
$checklistLines | Out-File -FilePath "DEPLOYMENT_CHECKLIST.txt" -Encoding UTF8
Write-Host "✅ Created DEPLOYMENT_CHECKLIST.txt" -ForegroundColor Green
Write-Host ""

# Summary
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "✅ Preparation Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📁 Files Created:" -ForegroundColor Yellow
Write-Host "   - railway-env-vars.txt (your environment variables)" -ForegroundColor White
Write-Host "   - DEPLOYMENT_CHECKLIST.txt (step-by-step guide)" -ForegroundColor White
Write-Host ""
Write-Host "🎯 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Open DEPLOYMENT_CHECKLIST.txt" -ForegroundColor White
Write-Host "   2. Follow the steps (takes ~10 minutes)" -ForegroundColor White
Write-Host "   3. Your JWT secret is already generated!" -ForegroundColor White
Write-Host ""
Write-Host "💡 Quick Links:" -ForegroundColor Cyan
Write-Host "   - Create GitHub repo: https://github.com/new" -ForegroundColor Gray
Write-Host "   - Deploy to Railway: https://railway.app/" -ForegroundColor Gray
Write-Host ""
Write-Host "🚀 Ready to deploy! Good luck!" -ForegroundColor Green
Write-Host ""
