# Deploy to Vercel - Frontend + Backend Setup

## Strategy: Split Deployment
- **Frontend (React)** → Vercel (fast, free, perfect for React)
- **Backend (Express + Socket.io)** → Render (or keep trying Render, or use Railway paid)

---

## Part 1: Deploy Frontend to Vercel (5 minutes)

### Step 1: Sign Up
1. Go to https://vercel.com/
2. Click "Sign Up"
3. Sign up with GitHub (pilka022 account)
4. Authorize Vercel

### Step 2: Import Project
1. Click "Add New..." → "Project"
2. Import your repository: `pilka022/chatpal-app`
3. Click "Import"

### Step 3: Configure
1. **Framework Preset:** Vite (or React)
2. **Root Directory:** `client`
3. **Build Command:** `npm run build`
4. **Output Directory:** `dist`
5. **Install Command:** `npm install`

### Step 4: Add Environment Variable
1. Click "Environment Variables"
2. Add:
   - **Name:** `VITE_API_URL`
   - **Value:** `https://chatpal-pht4.onrender.com` (your Render backend URL)
   - **Environment:** Production, Preview, Development (check all)
3. Click "Save"

### Step 5: Deploy
1. Click "Deploy"
2. Wait 2-3 minutes
3. Get your frontend URL: `https://your-app.vercel.app`

---

## Part 2: Fix Backend on Render

We still need the backend working. Let's try one more fix:

### In Render Settings:
**Build Command:**
```bash
cd backend && npm install && cd ../client && npm install && npm run build
```

**Start Command:**
```bash
cd backend && node server.js
```

---

## Alternative: Deploy Backend to Railway (Paid)

If Render keeps failing, Railway's paid plan ($5/month) works great and is easier.

---

## Or: Use Vercel for Both (with limitations)

Vercel can host Node.js backends, but Socket.io might have issues. We can try it if you want!

---

**Which do you prefer?**
1. Frontend Vercel + Backend Render (try to fix)
2. Frontend Vercel + Backend Railway (paid)
3. Both on Vercel (might have Socket.io issues)


