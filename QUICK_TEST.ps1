# Quick Test Script for ChatPal Project
# Run this in PowerShell to test your project

Write-Host "🧪 ChatPal Project Quick Test" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Check if backend is running
Write-Host "1️⃣ Testing Backend Health..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/health" -Method GET -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host "   ✅ Backend is running!" -ForegroundColor Green
        $health = $response.Content | ConvertFrom-Json
        Write-Host "   📊 Status: $($health.status)" -ForegroundColor Green
        Write-Host "   💾 Database: $($health.database.state)" -ForegroundColor Green
    }
} catch {
    Write-Host "   ❌ Backend is NOT running!" -ForegroundColor Red
    Write-Host "   💡 Start backend with: cd backend; npm start" -ForegroundColor Yellow
}

Write-Host ""

# Test 2: Check if API endpoint is accessible
Write-Host "2️⃣ Testing API Endpoint..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api" -Method GET -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host "   ✅ API is accessible!" -ForegroundColor Green
        $api = $response.Content | ConvertFrom-Json
        Write-Host "   📡 API Version: $($api.version)" -ForegroundColor Green
    }
} catch {
    Write-Host "   ❌ API endpoint not accessible!" -ForegroundColor Red
}

Write-Host ""

# Test 3: Check diagnostic endpoint
Write-Host "3️⃣ Testing Diagnostic Endpoint..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/diagnostic" -Method GET -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host "   ✅ Diagnostic endpoint working!" -ForegroundColor Green
        $diag = $response.Content | ConvertFrom-Json
        Write-Host "   💾 Database Connected: $($diag.database.connected)" -ForegroundColor $(if ($diag.database.connected) { "Green" } else { "Yellow" })
        Write-Host "   🔐 JWT Secret: $($diag.environment.hasJwtSecret)" -ForegroundColor $(if ($diag.environment.hasJwtSecret) { "Green" } else { "Yellow" })
    }
} catch {
    Write-Host "   ❌ Diagnostic endpoint not accessible!" -ForegroundColor Red
}

Write-Host ""

# Test 4: Check if frontend port is in use (indicates frontend might be running)
Write-Host "4️⃣ Checking Frontend Port..." -ForegroundColor Yellow
try {
    $connection = Test-NetConnection -ComputerName localhost -Port 5173 -WarningAction SilentlyContinue
    if ($connection.TcpTestSucceeded) {
        Write-Host "   ✅ Frontend port 5173 is in use (frontend might be running)" -ForegroundColor Green
        Write-Host "   🌐 Open: http://localhost:5173" -ForegroundColor Cyan
    } else {
        Write-Host "   ⚠️  Frontend port 5173 is not in use" -ForegroundColor Yellow
        Write-Host "   💡 Start frontend with: cd client; npm run dev" -ForegroundColor Yellow
    }
} catch {
    Write-Host "   ⚠️  Could not check frontend port" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✅ Quick Test Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Make sure backend is running: cd backend; npm start" -ForegroundColor White
Write-Host "   2. Make sure frontend is running: cd client; npm run dev" -ForegroundColor White
Write-Host "   3. Open browser: http://localhost:5173" -ForegroundColor White
Write-Host "   4. Try to register/login" -ForegroundColor White
Write-Host ""

