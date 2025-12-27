# Required Environment Variables for Render Deployment

## Critical Environment Variables

Your backend needs these environment variables set in Render:

### 1. MONGO_URI (REQUIRED)
- **What it is:** Your MongoDB Atlas connection string
- **How to get it:** See `HOW_TO_GET_MONGO_URI.md`
- **Format:** `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority`
- **Where to set:** Render Dashboard → Your Service → Environment tab
- **Status:** ❌ **MUST BE SET** - Without this, database operations will fail

### 2. JWT_SECRET (RECOMMENDED for Production)
- **What it is:** Secret key for signing JWT tokens
- **Default:** Uses "secret" if not set (NOT SECURE for production!)
- **How to generate:** Use a random string, e.g., `openssl rand -base64 32`
- **Example:** `my-super-secret-jwt-key-12345-abcdef`
- **Where to set:** Render Dashboard → Your Service → Environment tab
- **Status:** ⚠️ **SHOULD BE SET** - Using default is insecure

### 3. NODE_ENV (OPTIONAL)
- **What it is:** Environment mode (development/production)
- **Default:** Not set (treated as development)
- **Value:** `production` (for production deployments)
- **Where to set:** Render Dashboard → Your Service → Environment tab
- **Status:** ✅ Optional - Helps with error messages

### 4. PORT (AUTO-SET by Render)
- **What it is:** Port number for the server
- **Default:** 5000
- **Note:** Render automatically sets this - don't override unless needed

## How to Set Environment Variables in Render

1. Go to https://dashboard.render.com
2. Select your backend service
3. Click on **Environment** tab (left sidebar)
4. Click **Add Environment Variable**
5. Enter:
   - **Key:** The variable name (e.g., `MONGO_URI`)
   - **Value:** The variable value
6. Click **Save Changes**
7. **Render will automatically redeploy** your service

## Quick Setup Checklist

- [ ] `MONGO_URI` is set with your MongoDB Atlas connection string
- [ ] `JWT_SECRET` is set with a strong random string (for production)
- [ ] `NODE_ENV` is set to `production` (optional but recommended)
- [ ] Service has been redeployed after setting variables
- [ ] Check `/api/diagnostic` endpoint to verify all variables are set

## Verify Your Setup

After setting environment variables, visit:
- `https://your-backend-url.onrender.com/api/diagnostic`

This will show you:
- Database connection status
- Which environment variables are set
- Server health information

## Common Issues

### Issue: "Internal server error" on login/register
**Possible causes:**
1. `MONGO_URI` not set → Database operations fail
2. `MONGO_URI` incorrect → Can't connect to MongoDB
3. MongoDB Atlas Network Access not configured → Connection blocked

**Fix:**
1. Set `MONGO_URI` in Render
2. Verify MongoDB Atlas Network Access allows `0.0.0.0/0`
3. Check Render logs for specific error messages

### Issue: "Database connection not available"
**Cause:** MongoDB connection failed or not established
**Fix:**
1. Check `MONGO_URI` is correct
2. Check MongoDB Atlas is running
3. Check Network Access settings in Atlas
4. Wait a few seconds and try again (Render free tier may be slow)

### Issue: "Invalid credentials" even with correct password
**Possible causes:**
1. Database not connected → Can't verify user
2. User doesn't exist in database
3. Password hash mismatch

**Fix:**
1. Check database connection status via `/api/diagnostic`
2. Verify `MONGO_URI` is set correctly
3. Try registering a new user first

## Testing

1. **Check diagnostic endpoint:**
   ```bash
   curl https://your-backend-url.onrender.com/api/diagnostic
   ```

2. **Check health endpoint:**
   ```bash
   curl https://your-backend-url.onrender.com/health
   ```

3. **Check Render logs:**
   - Render Dashboard → Your Service → Logs
   - Look for startup messages showing environment variable status

## Security Notes

- **Never commit** `.env` files to Git
- Use **strong, random** values for `JWT_SECRET` in production
- **Restrict** MongoDB Atlas Network Access to specific IPs when possible
- **Rotate** secrets periodically in production

