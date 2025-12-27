# Quick Fix: Internal Server Error

## Most Common Causes

### 1. MONGO_URI Not Set (90% of cases)
**Symptom:** "Internal server error" on login/register
**Fix:**
1. Go to Render Dashboard → Your Backend Service → Environment tab
2. Add `MONGO_URI` with your MongoDB Atlas connection string
3. Save and wait for redeploy

### 2. Database Connection Failed
**Symptom:** "Internal server error" or "Database connection not available"
**Fix:**
1. Check MongoDB Atlas is running
2. Check Network Access allows `0.0.0.0/0`
3. Verify `MONGO_URI` connection string is correct
4. Check Render logs for connection errors

### 3. Missing JWT_SECRET (Less common)
**Symptom:** "Internal server error" on token operations
**Fix:**
1. Go to Render Dashboard → Environment tab
2. Add `JWT_SECRET` with a random string (e.g., `my-secret-key-12345`)
3. Save and redeploy

## Diagnostic Steps

### Step 1: Check Diagnostic Endpoint
Visit: `https://your-backend-url.onrender.com/api/diagnostic`

This will show:
- ✅ Database connection status
- ✅ Environment variables status
- ✅ Server health

### Step 2: Check Render Logs
1. Go to Render Dashboard → Your Service → Logs
2. Look for:
   - `❌` error messages
   - `⚠️` warnings
   - Database connection messages

### Step 3: Check Environment Variables
In Render Dashboard → Environment tab, verify:
- [ ] `MONGO_URI` is set
- [ ] `JWT_SECRET` is set (recommended)
- [ ] `NODE_ENV` is set to `production` (optional)

## Quick Test

1. **Test backend directly:**
   ```bash
   curl https://your-backend-url.onrender.com/health
   ```
   Should return: `{"status":"ok",...}`

2. **Test diagnostic:**
   ```bash
   curl https://your-backend-url.onrender.com/api/diagnostic
   ```
   Check `database.connected` - should be `true`

3. **Test login endpoint:**
   ```bash
   curl -X POST https://your-backend-url.onrender.com/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"identifier":"test","password":"test"}'
   ```
   Should return error message (not "Internal server error")

## If Still Getting Errors

1. **Check Render logs** for the exact error message
2. **Check diagnostic endpoint** to see what's missing
3. **Verify MongoDB Atlas:**
   - Cluster is running
   - Network Access allows all IPs (`0.0.0.0/0`)
   - Connection string is correct
4. **Try redeploying** the service in Render

## Expected Behavior After Fix

- ✅ `/health` returns `{"status":"ok"}`
- ✅ `/api/diagnostic` shows `database.connected: true`
- ✅ Login/register return proper error messages (not "Internal server error")
- ✅ Render logs show "✅ MongoDB Atlas connected"

