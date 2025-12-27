# 🚀 Step-by-Step Deployment Guide

## Overview
This guide will walk you through deploying ChatPal from scratch:
1. ✅ **Step 1:** Connect MongoDB Database
2. ✅ **Step 2:** Deploy Backend to Render
3. ✅ **Step 3:** Deploy Frontend to Vercel
4. ✅ **Step 4:** Test Everything

---

## 📋 **STEP 1: Connect MongoDB Database**

### 1.1 Get Your MongoDB Atlas Connection String

1. **Go to MongoDB Atlas:**
   - Visit https://cloud.mongodb.com
   - Sign in to your account

2. **Create/Select Cluster:**
   - If you don't have a cluster: Click **"Build a Database"** → Choose **FREE (M0) Shared** → Select region → **Create**
   - If you have a cluster: Click on your cluster name

3. **Create Database User:**
   - Go to **Database Access** (left sidebar)
   - Click **"Add New Database User"**
   - Choose **"Password"** authentication
   - Username: `chatpal-admin` (or your choice)
   - Click **"Autogenerate Secure Password"** → **COPY THE PASSWORD** (you won't see it again!)
   - Select **"Atlas Admin"** privileges
   - Click **"Add User"**

4. **Configure Network Access:**
   - Go to **Network Access** (left sidebar)
   - Click **"Add IP Address"**
   - Click **"Allow Access from Anywhere"** (for testing) or add specific IPs
   - Click **"Confirm"**

5. **Get Connection String:**
   - Go back to your cluster
   - Click **"Connect"** button
   - Choose **"Drivers"**
   - Select **Node.js** driver, latest version
   - Copy the connection string (looks like):
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

6. **Format Your Connection String:**
   - Replace `<username>` with your database username (e.g., `chatpal-admin`)
   - Replace `<password>` with your password
   - **IMPORTANT:** If password has special characters, URL-encode them:
     - `@` → `%40`
     - `#` → `%23`
     - `%` → `%25`
     - `&` → `%26`
   - Add database name before `?`:
     ```
     mongodb+srv://chatpal-admin:YourPassword@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
     ```

### 1.2 Test Connection Locally (Optional but Recommended)

1. **Create `.env` file in project root:**
   ```env
   MONGO_URI=mongodb+srv://chatpal-admin:YourPassword@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

2. **Test connection:**
   ```bash
   cd backend
   npm start
   ```

3. **Open browser:**
   - Go to: http://localhost:5000/api/test-mongo
   - Should see: `{"success":true,"message":"MongoDB connection test successful!"}`

4. **If connection fails:**
   - Check MongoDB Atlas → Database Access (user exists?)
   - Check MongoDB Atlas → Network Access (IP allowed?)
   - Verify password is URL-encoded if it has special characters
   - Check connection string format

---

## 🖥️ **STEP 2: Deploy Backend to Render**

### 2.1 Connect GitHub Repository

1. **Go to Render Dashboard:**
   - Visit https://dashboard.render.com
   - Sign in (or create account)

2. **Create New Web Service:**
   - Click **"New +"** → **"Web Service"**
   - Connect your GitHub account (if not connected)
   - Select your repository: `chatgpt pal project` (or your repo name)
   - Click **"Connect"**

### 2.2 Configure Backend Service

1. **Basic Settings:**
   - **Name:** `chatpal-backend` (or your choice)
   - **Region:** Choose closest to you
   - **Branch:** `main` (or your default branch)
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

2. **Environment Variables:**
   Click **"Add Environment Variable"** and add:
   
   | Key | Value |
   |-----|-------|
   | `MONGO_URI` | Your MongoDB connection string (from Step 1.1) |
   | `JWT_SECRET` | A random secret string (e.g., generate with: `openssl rand -base64 32`) |
   | `NODE_ENV` | `production` |
   | `PORT` | `10000` (Render sets this automatically, but good to have) |

3. **Plan:**
   - Choose **"Free"** plan (for testing)
   - Note: Free tier has cold starts (first request may take 30-60 seconds)

4. **Click "Create Web Service"**

### 2.3 Verify Backend Deployment

1. **Wait for deployment to complete** (2-5 minutes)

2. **Check deployment logs:**
   - Should see: `✅ MongoDB Atlas connected`
   - Should see: `Server running on port 10000`

3. **Test endpoints:**
   - Health check: `https://your-backend.onrender.com/health`
   - Should show: `{"status":"ok","database":{"connected":true}}`
   
   - Diagnostic: `https://your-backend.onrender.com/api/diagnostic`
   - Should show database connection status
   
   - Test MongoDB: `https://your-backend.onrender.com/api/test-mongo`
   - Should show: `{"success":true,"message":"MongoDB connection test successful!"}`

4. **If backend fails:**
   - Check Render logs for errors
   - Verify `MONGO_URI` is correct in Environment tab
   - Check MongoDB Atlas Network Access
   - Verify database user credentials

5. **Copy your backend URL:**
   - Example: `https://chatpal-backend.onrender.com`
   - You'll need this for frontend deployment

---

## 🎨 **STEP 3: Deploy Frontend to Vercel**

### 3.1 Connect GitHub Repository

1. **Go to Vercel Dashboard:**
   - Visit https://vercel.com
   - Sign in (or create account)

2. **Import Project:**
   - Click **"Add New..."** → **"Project"**
   - Import your GitHub repository
   - Select your repository: `chatgpt pal project` (or your repo name)

### 3.2 Configure Frontend

1. **Project Settings:**
   - **Framework Preset:** Vite
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

2. **Environment Variables:**
   Click **"Add"** and add:
   
   | Key | Value |
   |-----|-------|
   | `VITE_API_BASE_URL` | Your Render backend URL (from Step 2.3) |
   |   | Example: `https://chatpal-backend.onrender.com` |

3. **Click "Deploy"**

### 3.3 Verify Frontend Deployment

1. **Wait for deployment** (1-2 minutes)

2. **Visit your Vercel URL:**
   - Example: `https://your-app.vercel.app`
   - Should see the login page

3. **Test the app:**
   - Try creating an account
   - Try logging in
   - Check browser console (F12) for errors

4. **If frontend fails:**
   - Check Vercel deployment logs
   - Verify `VITE_API_BASE_URL` is set correctly
   - Check browser console for network errors
   - Verify backend is running and accessible

---

## ✅ **STEP 4: Test Everything**

### 4.1 Test Backend

1. **Health Check:**
   ```
   GET https://your-backend.onrender.com/health
   ```
   Expected: `{"status":"ok","database":{"connected":true}}`

2. **Test MongoDB:**
   ```
   GET https://your-backend.onrender.com/api/test-mongo
   ```
   Expected: `{"success":true,"message":"MongoDB connection test successful!"}`

3. **Test API:**
   ```
   GET https://your-backend.onrender.com/api
   ```
   Expected: API info message

### 4.2 Test Frontend

1. **Open your Vercel URL**

2. **Create Account:**
   - Fill in registration form
   - Should successfully create account and log in

3. **Login:**
   - Log out
   - Log back in with your credentials
   - Should successfully log in

4. **Test Features:**
   - Send messages
   - Upload files/images
   - Search users
   - Create chats

### 4.3 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| **"Network error"** | Check `VITE_API_BASE_URL` in Vercel |
| **"Database not connected"** | Check `MONGO_URI` in Render |
| **"Auth required"** | Verify MongoDB username/password in `MONGO_URI` |
| **"Timeout"** | Normal for Render free tier (first request takes 30-60s) |
| **"Invalid credentials"** | Check login improvements in code |

---

## 📝 **Quick Checklist**

### MongoDB Atlas:
- [ ] Cluster created
- [ ] Database user created (username + password copied)
- [ ] Network Access configured (allow from anywhere)
- [ ] Connection string formatted correctly (with database name)
- [ ] Password URL-encoded if it has special characters

### Render (Backend):
- [ ] Repository connected
- [ ] Root directory set to `backend`
- [ ] Build command: `npm install`
- [ ] Start command: `npm start`
- [ ] `MONGO_URI` environment variable set
- [ ] `JWT_SECRET` environment variable set
- [ ] `NODE_ENV` set to `production`
- [ ] Deployment successful
- [ ] Health check returns `{"status":"ok"}`
- [ ] MongoDB test returns `{"success":true}`

### Vercel (Frontend):
- [ ] Repository connected
- [ ] Root directory set to `client`
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] `VITE_API_BASE_URL` environment variable set (to Render backend URL)
- [ ] Deployment successful
- [ ] Can access login page
- [ ] Can create account
- [ ] Can log in

---

## 🎉 **You're Done!**

Your ChatPal app should now be fully deployed and working!

**Backend URL:** `https://your-backend.onrender.com`  
**Frontend URL:** `https://your-app.vercel.app`

---

## 🔧 **Need Help?**

If something doesn't work:
1. Check the logs in Render (backend) and Vercel (frontend)
2. Check browser console (F12) for frontend errors
3. Verify all environment variables are set correctly
4. Test MongoDB connection using `/api/test-mongo` endpoint
5. Check MongoDB Atlas → Database Access and Network Access

---

**Good luck with your deployment! 🚀**

