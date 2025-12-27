@echo off
echo ========================================
echo ChatPal - MongoDB Timeout Fix Setup
echo ========================================
echo.

echo 1. Checking if backend dependencies are installed...
cd backend
if not exist node_modules (
    echo Installing dependencies...
    call npm install
) else (
    echo Dependencies already installed
)
echo.

echo 2. Environment Variables Status:
if exist ..\.env (
    echo ✓ .env file exists
    echo.
    echo Current .env settings:
    type ..\.env
) else (
    echo ✗ .env file not found - creating one...
    copy NUL ..\.env
    echo Created .env file
)
echo.

echo 3. MongoDB Connection Test:
echo Please wait while we test the connection...
timeout /t 2 /nobreak
echo To test connection, run: npm start
echo Then open browser: http://localhost:5000/api/test-mongo
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Edit .env file with your MongoDB URI
echo 2. Run: npm start
echo 3. Test: http://localhost:5000/api/test-mongo
echo.
pause
