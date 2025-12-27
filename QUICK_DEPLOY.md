# Quick Deployment Guide

## 🚀 Deploy to Railway (5 minutes)

### Step 1: Get Your Credentials

**⚠️ MongoDB is OPTIONAL for testing, but REQUIRED for production!**

**Option A: Quick Test (No MongoDB - Data Lost on Restart)**
- Skip MongoDB setup
- App will work but lose all data when server restarts
- Good for: Testing deployment only

**Option B: Production (With MongoDB - Data Persists)**
1. **MongoDB Atlas** (https://www.mongodb.com/cloud/atlas) - FREE
   - Create free account (no credit card)
   - Create cluster → Connect → Get connection string
   - Example: `mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true&w=majority`
   - Takes 5 minutes

2. **Cloudinary** (https://cloudinary.com/) - FREE
   - Create free account
   - Copy: Cloud Name, API Key, API Secret

3. **Generate JWT Secret:**
   ```bash
   # Windows PowerShell
   [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
   
   # Or use: https://randomkeygen.com/
   ```

### Step 2: Deploy to Railway

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Go to Railway:**
   - Visit https://railway.app/
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository

3. **Add Environment Variables:**
   - In Railway dashboard → Your Service → Variables
   - Add these (replace with your actual values):
   
   **Minimum Required:**
   ```
   PORT=5000
   NODE_ENV=production
   JWT_SECRET=your-generated-secret-here
   ```
   
   **For Production (Recommended):**
   ```
   MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true&w=majority
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```
   
   **Note:** If you skip `MONGO_URI`, app will use in-memory database (data lost on restart)

4. **Configure Build:**
   - Settings → Build & Deploy
   - Build Command: `cd backend && npm install && cd ../client && npm install && npm run build`
   - Start Command: `cd backend && npm start`

5. **Deploy:**
   - Railway auto-deploys on push
   - Or click "Deploy" button
   - Wait 2-3 minutes

6. **Get Your URL:**
   - Railway will give you a URL like: `https://your-app.railway.app`
   - Click "Generate Domain" if needed

### Step 3: Test Your App

1. Visit your Railway URL
2. Register a new account
3. Test messaging features

---

## 🎯 Alternative: Deploy Backend + Frontend Separately

### Backend (Railway/Render)
- Follow steps above, but only deploy backend
- Get backend URL: `https://your-backend.railway.app`

### Frontend (Vercel - Free & Fast)

1. **Build locally:**
   ```bash
   cd client
   npm install
   npm run build
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com/
   - Import GitHub repo
   - Settings:
     - Root Directory: `client`
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Environment Variable: `VITE_API_URL=https://your-backend.railway.app`

3. **Deploy:**
   - Vercel auto-deploys
   - Get frontend URL: `https://your-app.vercel.app`

---

## ✅ Post-Deployment Checklist

- [ ] App loads without errors
- [ ] Can register/login
- [ ] Can send messages
- [ ] Socket.io works (real-time updates)
- [ ] File uploads work
- [ ] No console errors

---

## 🐛 Troubleshooting

**Backend won't start:**
- Check all environment variables are set
- Check MongoDB connection string format
- View logs in Railway dashboard

**Frontend can't connect:**
- Verify backend URL is correct
- Check CORS settings
- Check browser console for errors

**Socket.io not working:**
- Ensure WebSocket is enabled (Railway supports this)
- Check authentication token

---

## 📞 Need Help?

- Railway Docs: https://docs.railway.app/
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Check `DEPLOYMENT.md` for detailed instructions

