# 🧪 Test MongoDB Connection Locally

## Quick Test Before Deployment

This guide helps you test your MongoDB connection **before** deploying to Render.

---

## Step 1: Get Your MongoDB Connection String

Follow the steps in `HOW_TO_GET_MONGO_URI.md` to get your connection string.

Your connection string should look like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
```

---

## Step 2: Create `.env` File

1. **Create `.env` file in project root** (same level as `backend` and `client` folders):

```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
PORT=5000
```

**Important:**
- Replace `username` and `password` with your MongoDB Atlas credentials
- Replace `cluster0.xxxxx.mongodb.net` with your cluster address
- Replace `chatpal` with your database name
- If password has special characters, URL-encode them:
  - `@` → `%40`
  - `#` → `%23`
  - `%` → `%25`

---

## Step 3: Test Connection

### Option A: Start Backend Server

1. **Open terminal in project root:**
   ```bash
   cd backend
   npm install  # If not already installed
   npm start
   ```

2. **Look for these messages:**
   ```
   ✅ MongoDB Atlas connected
   Server running on port 5000
   ```

3. **If you see errors:**
   - Check `.env` file format
   - Verify MongoDB Atlas Network Access (allow from anywhere)
   - Verify database user credentials
   - Check password URL-encoding

### Option B: Test Endpoint

1. **Start backend server** (from Option A)

2. **Open browser:**
   - Go to: http://localhost:5000/api/test-mongo

3. **Expected response:**
   ```json
   {
     "success": true,
     "message": "MongoDB connection test successful!",
     "details": "Connection string is correct and database is accessible"
   }
   ```

4. **If you see errors:**
   - Check the error message
   - Verify connection string format
   - Check MongoDB Atlas settings

### Option C: Diagnostic Endpoint

1. **Start backend server**

2. **Open browser:**
   - Go to: http://localhost:5000/api/diagnostic

3. **Check the response:**
   - `database.connected` should be `true`
   - `database.state` should be `"connected"`
   - `environment.mongoUri.hasUri` should be `true`

---

## Step 4: Test Database Operations

1. **Start backend server**

2. **Test registration:**
   - Go to: http://localhost:5000 (or your frontend)
   - Try creating an account
   - Should successfully create user in MongoDB

3. **Check MongoDB Atlas:**
   - Go to MongoDB Atlas → Browse Collections
   - Should see your database and collections
   - Should see the user you created

---

## Common Issues

### ❌ "MONGO_URI not set"
**Solution:** Create `.env` file in project root with `MONGO_URI=...`

### ❌ "Authentication failed" or "auth required"
**Solution:** 
- Check username/password in connection string
- Verify user exists in MongoDB Atlas → Database Access
- URL-encode special characters in password

### ❌ "Connection timeout"
**Solution:**
- Check MongoDB Atlas → Network Access (allow from anywhere)
- Verify connection string format
- Check internet connection

### ❌ "Invalid connection string"
**Solution:**
- Verify format: `mongodb+srv://username:password@cluster/...`
- Check for extra spaces
- Verify database name is included

---

## ✅ Success Checklist

- [ ] `.env` file created in project root
- [ ] `MONGO_URI` set correctly
- [ ] Backend starts without errors
- [ ] See "✅ MongoDB Atlas connected" message
- [ ] `/api/test-mongo` returns `{"success":true}`
- [ ] `/api/diagnostic` shows `database.connected: true`
- [ ] Can create account (user saved to MongoDB)

---

## 🚀 Next Step

Once local connection works, proceed to **STEP 2** in `STEP_BY_STEP_DEPLOYMENT.md` to deploy backend to Render.

---

**If local test fails, fix it before deploying to avoid issues in production!**

