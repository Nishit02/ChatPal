# Deploy to Render Instead (Free Tier Works!)

Railway's free plan is limited. Let's use Render - it has a better free tier for web apps!

## Step 1: Sign Up for Render

1. Go to: https://render.com/
2. Click "Get Started for Free"
3. Sign up with GitHub (use your pilka022 account)
4. Authorize Render

## Step 2: Create Web Service

1. Click "New +" button (top right)
2. Select "Web Service"
3. Connect your GitHub account if not already connected
4. Select your repository: `pilka022/chatpal-app`
5. Click "Connect"

## Step 3: Configure Service

Fill in these settings:

**Name:** `chatpal-app` (or any name)

**Environment:** `Node`

**Build Command:**
```
cd backend && npm install && cd ../client && npm install && npm run build
```

**Start Command:**
```
cd backend && npm start
```

**Plan:** Select "Free" (or "Starter" if you want)

Click "Create Web Service"

## Step 4: Add Environment Variables

1. Go to "Environment" tab
2. Click "Add Environment Variable"
3. Add these 3 variables:

   **PORT** = `5000`
   
   **NODE_ENV** = `production`
   
   **JWT_SECRET** = `4N3alBQXp0pyB9/HNJmcx5wj67W4BJ8sXBdScc6If4M=`

4. Render will automatically redeploy

## Step 5: Get Your URL

1. Wait for deployment to complete (3-5 minutes)
2. Your app will be at: `https://chatpal-app.onrender.com` (or similar)
3. Copy the URL

## Step 6: Test

1. Visit your Render URL
2. Register a new account
3. Test messaging
4. 🎉 Done!

---

**Note:** Render's free tier spins down after 15 minutes of inactivity, but it's free and works great for deployment!

