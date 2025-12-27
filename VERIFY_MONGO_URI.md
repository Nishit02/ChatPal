# How to Verify Your MONGO_URI is Correct

## Step 1: Check Diagnostic Endpoint

Visit: `https://your-backend-url.onrender.com/api/diagnostic`

Look for:
- `database.connected` - Should be `true`
- `troubleshooting.checkMongoUri` - Should show ✅
- `troubleshooting.checkConnection` - Should show ✅

## Step 2: Test MongoDB Connection

Visit: `https://your-backend-url.onrender.com/api/test-mongo`

This will:
- Test if `MONGO_URI` is set
- Try to connect to MongoDB
- Show specific error if authentication fails

## Step 3: Verify MONGO_URI Format

Your connection string should look like:
```
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

### Check Each Part:

1. **Protocol**: Must start with `mongodb+srv://`
2. **Username**: Replace `USERNAME` with your MongoDB Atlas username
3. **Password**: Replace `PASSWORD` with your MongoDB Atlas password
   - If password has special characters, URL-encode them
4. **Cluster**: `cluster0.xxxxx.mongodb.net` (your actual cluster address)
5. **Database**: `/DATABASE_NAME` (e.g., `/chatpal`)
6. **Options**: `?retryWrites=true&w=majority`

## Step 4: Common Issues

### Issue 1: Still Has Placeholders
❌ **Wrong:** `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/chatpal`
✅ **Fix:** Replace `<username>` and `<password>` with actual values

### Issue 2: Special Characters Not Encoded
❌ **Wrong:** `mongodb+srv://user:pass@word@cluster0.xxxxx.mongodb.net/chatpal`
✅ **Fix:** Encode `@` as `%40`: `mongodb+srv://user:pass%40word@cluster0.xxxxx.mongodb.net/chatpal`

### Issue 3: Missing Database Name
❌ **Wrong:** `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net?retryWrites=true&w=majority`
✅ **Fix:** Add database name: `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority`

### Issue 4: Wrong Credentials
❌ **Wrong:** Username/password don't match MongoDB Atlas
✅ **Fix:** 
1. Go to MongoDB Atlas → Database Access
2. Check your username
3. Reset password if needed
4. Update MONGO_URI in Render

## Step 5: Get Fresh Connection String from MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Select your project → Your cluster
3. Click **Connect** → **Drivers**
4. Select **Node.js** → Latest version
5. Copy the connection string
6. Replace `<username>` and `<password>`
7. Add your database name before the `?`
8. URL-encode special characters in password
9. Paste into Render → Environment Variables → MONGO_URI
10. Save and wait for redeploy

## Step 6: Verify After Update

1. Wait for Render to redeploy (2-3 minutes)
2. Visit `/api/diagnostic` - should show `database.connected: true`
3. Visit `/api/test-mongo` - should show "connection test successful"
4. Try login/register - should work without "auth required" error

## Quick Test Checklist

- [ ] `/api/diagnostic` shows `database.connected: true`
- [ ] `/api/test-mongo` shows "connection test successful"
- [ ] `MONGO_URI` in Render has no placeholders (`<username>`, `<password>`)
- [ ] Special characters in password are URL-encoded
- [ ] Database name is included in connection string
- [ ] Username matches MongoDB Atlas → Database Access
- [ ] Password matches MongoDB Atlas → Database Access
- [ ] Render service has been redeployed after updating `MONGO_URI`

## Still Getting "auth required" Error?

1. **Double-check credentials** in MongoDB Atlas
2. **Reset the password** - create a new password and update `MONGO_URI`
3. **Test connection string locally** using MongoDB Compass
4. **Check Render logs** for the exact error message
5. **Verify Network Access** in MongoDB Atlas allows `0.0.0.0/0`

