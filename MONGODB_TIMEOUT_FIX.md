# MongoDB Timeout Error - Complete Fix Guide

## Problem
You were getting this error:
```
Internal server error: Operation `users.findOne()` buffering timed out after 10000ms
```

## Root Causes Fixed

### 1. ✅ Missing `.env` File
- **Problem**: No `MONGO_URI` environment variable was set
- **Solution**: Created `.env` file with placeholder MongoDB connection string

### 2. ✅ Insufficient Connection Timeouts
- **Problem**: Default mongoose timeouts (30s) were too short for slow networks
- **Solution**: Increased timeouts to 60s for connection, 120s for socket operations

### 3. ✅ No Connection Verification
- **Problem**: Queries were attempted without verifying MongoDB connection first
- **Solution**: Added `checkMongoConnection()` helper with automatic retry logic

### 4. ✅ Buffering Issues
- **Problem**: Mongoose was buffering commands when connection was slow
- **Solution**: Set `bufferMaxEntries: 0` to throw errors immediately instead of buffering

### 5. ✅ Missing Query Timeouts
- **Problem**: Individual queries had no timeout protection
- **Solution**: Added `.timeout(30000)` to User.findOne() queries

## What Changed

### Files Modified:
1. **backend/server.js** - Updated MongoDB connection options
2. **backend/controllers/authController.js** - Added connection checks and query timeouts
3. **.env** - Created with MONGO_URI placeholder

### Key Changes:

#### server.js
```javascript
await mongoose.connect(MONGO_URI, { 
  serverSelectionTimeoutMS: 60000,    // 60 seconds
  socketTimeoutMS: 120000,             // 120 seconds
  connectTimeoutMS: 60000,             // 60 seconds
  bufferMaxEntries: 0,                 // Prevent buffering delays
  keepAlive: true,
  keepAliveInitialDelay: 10000
});
```

#### authController.js
```javascript
// Added connection check with retry
await checkMongoConnection(3, 500);

// Added query timeout
const existingUser = await User.findOne({...}).timeout(30000);
const user = await User.findOne({...}).timeout(30000);
```

## How to Fix It Now

### Step 1: Set Up MongoDB URI
You need a valid MongoDB connection string. Choose one:

#### Option A: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a cluster
4. Click "Connect" → "Drivers"
5. Copy the connection string
6. Update `.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/chatpal?retryWrites=true&w=majority
```

#### Option B: Local MongoDB
```
MONGO_URI=mongodb://localhost:27017/chatpal
```

### Step 2: Update Environment Variables
Edit `.env` file in project root:
```env
MONGO_URI=your_actual_mongodb_uri_here
JWT_SECRET=your_secret_key_here
NODE_ENV=development
PORT=5000
```

### Step 3: Restart Server
```bash
cd backend
npm install
npm start
```

## Testing

### Test MongoDB Connection
```bash
curl http://localhost:5000/api/test-mongo
```

Expected response:
```json
{
  "success": true,
  "message": "MongoDB connection test successful!"
}
```

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "username": "johndoe",
    "password": "SecurePass123",
    "email": "john@example.com",
    "phoneNumber": "+1234567890"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "johndoe",
    "password": "SecurePass123"
  }'
```

## Troubleshooting

### Still Getting Timeout?
1. Check MongoDB URI is correct: `GET http://localhost:5000/api/diagnostic`
2. Verify MongoDB cluster allows your IP (Atlas → Network Access)
3. Ensure username/password are correct in URI
4. If using MongoDB Atlas, check that cluster is running

### Authentication Error?
1. Verify username and password in MONGO_URI
2. Reset password in MongoDB Atlas if forgotten
3. Check database user exists: Atlas → Database Access

### Connection Refused?
1. If local MongoDB: Ensure mongod is running
2. If Atlas: Check internet connection and firewall

## How It Works Now

1. **Before sending a query**, the system checks if MongoDB is connected
2. **If not connected**, it retries 3 times with 500ms delays (total 1.5s)
3. **If still not connected**, it returns a 503 error asking user to retry
4. **If connected**, query executes with 30-second timeout
5. **Query times out**, mongoose throws error instead of buffering indefinitely

## Performance Impact
- ✅ No negative impact - just adds safety checks
- ✅ Faster error detection (30s vs buffering indefinitely)
- ✅ Better user experience (clear error messages)
- ✅ Automatic retry for temporary connection issues

## Next Steps
1. Update `.env` with your actual MongoDB URI
2. Test the `/api/test-mongo` endpoint
3. Try registering a new user
4. Try logging in

Let me know if you still have issues!
