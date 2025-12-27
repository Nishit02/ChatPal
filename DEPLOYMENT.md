# Deployment Guide

This guide will help you deploy your ChatPal application to Railway (recommended) or Render.

## Prerequisites

1. **Railway Account** (or Render) - REQUIRED
   - Sign up at https://railway.app/ (free tier available)
   - Or use Render at https://render.com/

2. **MongoDB Atlas Account** - OPTIONAL but RECOMMENDED
   - ⚠️ **Without MongoDB:** App works but loses all data on server restart
   - ✅ **With MongoDB:** Data persists forever (free tier available)
   - Sign up at https://www.mongodb.com/cloud/atlas
   - Create a free cluster (5 minutes)
   - Get your connection string

3. **Cloudinary Account** - OPTIONAL (for image uploads)
   - Sign up at https://cloudinary.com/
   - Get your Cloud Name, API Key, and API Secret
   - Without this, file uploads won't work

---

## Option 1: Deploy to Railway (Recommended)

Railway is the easiest option for full-stack apps with Socket.io support.

### Step 1: Prepare Your Repository

1. Make sure all your code is committed to a Git repository (GitHub, GitLab, or Bitbucket)

### Step 2: Create Railway Project

1. Go to https://railway.app/
2. Click "New Project"
3. Select "Deploy from GitHub repo" (or your Git provider)
4. Select your repository

### Step 3: Configure Environment Variables

In Railway dashboard, go to your service → Variables tab, and add:

```
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
JWT_SECRET=your-strong-random-secret-key-here
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

**Important:** Replace all placeholder values with your actual credentials!

### Step 4: Configure Build Settings

Railway will auto-detect the setup, but you can verify:

1. Go to Settings → Build & Deploy
2. Root Directory: Leave empty (or set to project root)
3. Build Command: `cd backend && npm install && cd ../client && npm install && npm run build`
4. Start Command: `cd backend && npm start`

### Step 5: Serve Frontend from Backend

We need to serve the built frontend from the Express server. Update `backend/server.js` to serve static files:

The server should serve the built frontend files. Let's add this configuration.

### Step 6: Deploy

1. Railway will automatically deploy when you push to your main branch
2. Or click "Deploy" in the Railway dashboard
3. Wait for deployment to complete
4. Your app will be available at `https://your-app-name.railway.app`

### Step 7: Update Frontend API URL

After deployment, update the `VITE_API_URL` environment variable in Railway to your deployed backend URL, then rebuild.

---

## Option 2: Deploy to Render

### Step 1: Create Web Service

1. Go to https://render.com/
2. Click "New +" → "Web Service"
3. Connect your repository

### Step 2: Configure Service

- **Name:** chatpal-backend
- **Environment:** Node
- **Build Command:** `cd backend && npm install && cd ../client && npm install && npm run build`
- **Start Command:** `cd backend && npm start`
- **Plan:** Free (or paid for better performance)

### Step 3: Add Environment Variables

Add the same environment variables as Railway (see above)

### Step 4: Deploy

Render will automatically deploy your service.

---

## Option 3: Separate Frontend/Backend Deployment

### Deploy Backend to Railway/Render

Follow the steps above, but only deploy the backend.

### Deploy Frontend to Vercel/Netlify

1. **Build the frontend:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com/
   - Import your repository
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Add Environment Variable: `VITE_API_URL=https://your-backend-url.railway.app`

3. **Deploy to Netlify:**
   - Go to https://www.netlify.com/
   - Drag and drop your `client/dist` folder
   - Or connect repository with:
     - Base directory: `client`
     - Build command: `npm run build`
     - Publish directory: `client/dist`
   - Add Environment Variable: `VITE_API_URL=https://your-backend-url.railway.app`

---

## Post-Deployment Checklist

- [ ] MongoDB Atlas connection string is set
- [ ] JWT_SECRET is set to a strong random string
- [ ] Cloudinary credentials are configured
- [ ] Frontend can connect to backend (check browser console)
- [ ] Socket.io connections work (check for connection errors)
- [ ] File uploads work (test profile picture upload)
- [ ] Authentication works (test login/register)

---

## Troubleshooting

### Backend won't start
- Check environment variables are set correctly
- Check MongoDB connection string format
- Check logs in Railway/Render dashboard

### Frontend can't connect to backend
- Verify `VITE_API_URL` is set correctly
- Check CORS settings in backend
- Verify backend URL is accessible

### Socket.io not working
- Ensure WebSocket support is enabled (Railway supports this automatically)
- Check that Socket.io path is correct
- Verify authentication token is being sent

### File uploads not working
- Verify Cloudinary credentials are correct
- Check file size limits
- Check backend logs for upload errors

---

## Security Notes

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Use strong JWT_SECRET** - Generate with: `openssl rand -base64 32`
3. **Use MongoDB Atlas IP whitelist** - Add Railway/Render IPs if needed
4. **Enable HTTPS** - Railway and Render provide this automatically

---

## Need Help?

- Railway Docs: https://docs.railway.app/
- Render Docs: https://render.com/docs
- MongoDB Atlas Setup: https://docs.atlas.mongodb.com/getting-started/

