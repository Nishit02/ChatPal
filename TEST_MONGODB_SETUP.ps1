#!/usr/bin/env powershell

# MongoDB Connection Diagnostic Tool
# This script tests your MongoDB configuration

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "ChatPal MongoDB Diagnostic Tool" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check .env file
Write-Host "1. Checking .env file..." -ForegroundColor Yellow
if (Test-Path ".\.env") {
    Write-Host "✓ .env file found" -ForegroundColor Green
    $env:MONGO_URI = (Get-Content ".\.env" | Select-String "MONGO_URI" | ForEach-Object {$_.Line.Split("=")[1]})
    if ($env:MONGO_URI) {
        Write-Host "✓ MONGO_URI is set" -ForegroundColor Green
        $uriPreview = if ($env:MONGO_URI.Length -gt 50) {
            $env:MONGO_URI.Substring(0, 30) + "..." + $env:MONGO_URI.Substring($env:MONGO_URI.Length - 15)
        } else {
            $env:MONGO_URI
        }
        Write-Host "  URI Preview: $uriPreview" -ForegroundColor Gray
    } else {
        Write-Host "✗ MONGO_URI not set in .env" -ForegroundColor Red
    }
} else {
    Write-Host "✗ .env file not found" -ForegroundColor Red
}
Write-Host ""

# Check Node.js and npm
Write-Host "2. Checking Node.js and npm..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "✓ Node.js: $nodeVersion" -ForegroundColor Green
    Write-Host "✓ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js or npm not found" -ForegroundColor Red
}
Write-Host ""

# Check backend dependencies
Write-Host "3. Checking backend dependencies..." -ForegroundColor Yellow
if (Test-Path ".\backend\node_modules") {
    Write-Host "✓ Backend node_modules found" -ForegroundColor Green
    $mongooseInstalled = Test-Path ".\backend\node_modules\mongoose"
    if ($mongooseInstalled) {
        Write-Host "✓ mongoose is installed" -ForegroundColor Green
    } else {
        Write-Host "✗ mongoose not found" -ForegroundColor Red
    }
} else {
    Write-Host "✗ Backend dependencies not installed" -ForegroundColor Red
    Write-Host "  Run: cd backend && npm install" -ForegroundColor Yellow
}
Write-Host ""

# Check if server can start
Write-Host "4. Testing server startup..." -ForegroundColor Yellow
Write-Host "Would you like to start the server now to test MongoDB connection?" -ForegroundColor Cyan
Write-Host "Press 'Y' to start server, or any other key to skip..." -ForegroundColor Gray

$response = Read-Host
if ($response -eq 'Y' -or $response -eq 'y') {
    Write-Host "Starting server..." -ForegroundColor Green
    cd backend
    npm start
} else {
    Write-Host "Skipped server startup" -ForegroundColor Gray
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Diagnostic Complete" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
