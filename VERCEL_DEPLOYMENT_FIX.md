# Vercel Deployment Fix Guide

## Problem
Network errors occur when the frontend tries to connect to the backend after deployment.

## Root Cause
The `VITE_API_BASE_URL` environment variable is not set correctly in Vercel, causing the frontend to default to `http://localhost:5000`, which doesn't work in production.

## Solution

### Step 1: Your Render Backend URL
✅ **Your backend is confirmed working at:** `https://chatpal-backend.onrender.com`

The backend is running and responding correctly. Now we just need to configure the frontend to use it.

### Step 2: Set Environment Variable in Vercel
1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Click **Add New**
5. Set:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://chatpal-backend.onrender.com` (your confirmed backend URL)
   - **Environment:** Select **Production**, **Preview**, and **Development** (or just Production if you only deploy there)
6. Click **Save**

### Step 3: Redeploy
1. After adding the environment variable, go to **Deployments**
2. Click the **three dots** (⋯) on your latest deployment
3. Click **Redeploy**
4. Wait for the build to complete (3-5 minutes)

### Step 4: Verify
1. Open your deployed Vercel URL
2. Open browser Developer Console (F12)
3. Check the console logs - you should see:
   ```
   🌐 API Base URL: https://chatpal-backend.onrender.com
   ```
4. If you still see `http://localhost:5000`, the environment variable wasn't set correctly

## Important Notes

1. **Vite Environment Variables**: 
   - Must start with `VITE_` prefix
   - Are embedded at **build time**, not runtime
   - You must **redeploy** after adding/changing them

2. **Render Free Tier**:
   - Services may "sleep" after 15 minutes of inactivity
   - First request after sleep takes 30-60 seconds to wake up
   - Consider upgrading to paid tier for always-on service

3. **CORS**:
   - The backend is configured to allow all origins
   - If you still get CORS errors, check Render logs

4. **Testing**:
   - ✅ Backend is confirmed working: `https://chatpal-backend.onrender.com/health`
   - Returns: `{"status":"ok","timestamp":"..."}`

## Troubleshooting

### Still Getting Network Errors?

1. **Check Backend Status**:
   - Visit your Render dashboard
   - Ensure service is "Live" (not "Sleeping")
   - Check logs for errors

2. **Verify Environment Variable**:
   - In Vercel, go to Settings → Environment Variables
   - Confirm `VITE_API_BASE_URL` is set correctly
   - Make sure it's set for the correct environment (Production)

3. **Check Browser Console**:
   - Open Developer Tools (F12)
   - Look for the API Base URL log
   - Check Network tab for failed requests

4. **Test Backend Directly**:
   ```bash
   curl https://chatpal-backend.onrender.com/health
   ```
   ✅ Should return: `{"status":"ok","timestamp":"..."}`

5. **Common Issues**:
   - **Wrong URL format**: Must be `https://` not `http://` ✅ (yours is correct)
   - **Trailing slash**: Don't include trailing slash ✅ (yours is correct: `https://chatpal-backend.onrender.com`)
   - **Backend sleeping**: First request after sleep takes time (your backend is currently awake)
   - **Build cache**: Try redeploying with "Clear cache and deploy"

## Quick Fix Checklist

- [ ] Backend is deployed and running on Render
- [ ] Backend URL is accessible (test `/health` endpoint)
- [ ] `VITE_API_BASE_URL` is set in Vercel environment variables
- [ ] Environment variable is set for Production environment
- [ ] Frontend has been redeployed after setting the variable
- [ ] Browser console shows correct API Base URL (not localhost)
- [ ] Network requests in browser DevTools show correct backend URL

