# 🔧 Fix Vercel Deployment - Account Creation Issue

## 🐛 Problem

When you try to create an account on https://chat-pal-three.vercel.app/, it fails because:
- The frontend is trying to connect to `http://localhost:5000` (which doesn't exist in production)
- `VITE_API_BASE_URL` environment variable is not set in Vercel

## ✅ Solution

### **Step 1: Set Environment Variable in Vercel**

1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Select your project: `chat-pal-three` (or your project name)
3. Go to **Settings** → **Environment Variables**
4. Add a new environment variable:
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://chatpal-backend.onrender.com` (your Render backend URL)
   - **Environment**: Select all (Production, Preview, Development)
5. Click **Save**

### **Step 2: Redeploy**

After setting the environment variable:
1. Go to **Deployments** tab
2. Click the **⋯** (three dots) on the latest deployment
3. Click **Redeploy**
4. Wait for deployment to complete

### **Step 3: Verify**

1. Open https://chat-pal-three.vercel.app/
2. Open browser DevTools (F12)
3. Go to **Console** tab
4. You should see: `🌐 API Base URL: https://chatpal-backend.onrender.com`
5. Try creating an account - it should work now!

## 🔍 How to Check Current Configuration

### **In Browser Console:**
Open DevTools (F12) → Console tab, you should see:
```
🌐 API Base URL: https://chatpal-backend.onrender.com
🔍 Environment: production
```

If you see `http://localhost:5000`, the environment variable is not set correctly.

### **Check Network Tab:**
1. Open DevTools (F12) → Network tab
2. Try to register/login
3. Look for the API request
4. The request URL should be: `https://chatpal-backend.onrender.com/api/auth/register`
5. NOT: `http://localhost:5000/api/auth/register`

## ⚠️ Common Issues

### **Issue 1: Still seeing localhost**
- **Solution**: Make sure you redeployed after setting the environment variable
- Environment variables are only available after redeployment

### **Issue 2: CORS Error**
- **Solution**: Your Render backend should already have CORS configured to allow all origins
- Check backend logs if CORS errors persist

### **Issue 3: Backend not responding**
- **Solution**: 
  1. Check if Render backend is running: Visit `https://chatpal-backend.onrender.com/health`
  2. Should return: `{"status":"ok",...}`
  3. If not, check Render logs for errors

### **Issue 4: Network Error**
- **Solution**:
  1. Verify backend URL is correct (no trailing slash)
  2. Check Render backend is awake (first request may take 30-60 seconds)
  3. Verify `MONGO_URI` is set in Render environment variables

## 📝 Quick Checklist

- [ ] `VITE_API_BASE_URL` is set in Vercel environment variables
- [ ] Value is: `https://chatpal-backend.onrender.com` (no trailing slash)
- [ ] Redeployed after setting environment variable
- [ ] Backend is accessible: `https://chatpal-backend.onrender.com/health`
- [ ] Browser console shows correct API URL (not localhost)
- [ ] Network tab shows requests going to Render backend

## 🎯 Expected Behavior After Fix

1. ✅ Browser console shows: `🌐 API Base URL: https://chatpal-backend.onrender.com`
2. ✅ Registration form submits successfully
3. ✅ Account is created in database
4. ✅ User is automatically logged in
5. ✅ Chat interface loads

---

**Still having issues?** Check the browser console and network tab for specific error messages!

