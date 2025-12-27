# Simple Deployment - Vercel + Fly.io

## Strategy:
- **Frontend** → Vercel (FREE, 2 minutes)
- **Backend** → Fly.io (FREE tier, simple CLI)

---

## Part 1: Frontend on Vercel (5 minutes)

### Quick Steps:
1. Go to https://vercel.com/
2. Sign up with GitHub
3. Import `pilka022/chatpal-app`
4. **Root Directory:** `client` ⚠️
5. Deploy!

See `VERCEL_FRONTEND_SETUP.md` for details.

---

## Part 2: Backend on Fly.io (10 minutes)

### Option A: Using Fly CLI (Recommended)

1. **Install Fly CLI:**
   ```powershell
   iwr https://fly.io/install.ps1 -useb | iex
   ```

2. **Login:**
   ```powershell
   fly auth login
   ```

3. **Navigate to backend:**
   ```powershell
   cd backend
   ```

4. **Launch app:**
   ```powershell
   fly launch
   ```
   - App name: `chatpal-backend`
   - Region: Choose closest
   - No to PostgreSQL/Redis

5. **Set environment variables:**
   ```powershell
   fly secrets set PORT=5000 NODE_ENV=production JWT_SECRET=4N3alBQXp0pyB9/HNJmcx5wj67W4BJ8sXBdScc6If4M=
   fly secrets set MONGO_URI=your-mongodb-connection-string
   ```

6. **Deploy:**
   ```powershell
   fly deploy
   ```

7. **Get URL:**
   ```powershell
   fly status
   ```

---

## Part 3: Connect Frontend to Backend

1. Go to Vercel → Your project → Settings → Environment Variables
2. Add/Update: `VITE_API_URL` = `https://chatpal-backend.fly.dev`
3. Redeploy

---

## Why Fly.io?

✅ Free tier (3 shared VMs)  
✅ Simple CLI  
✅ No complex build configs  
✅ Works great with Node.js  
✅ Automatic HTTPS  

---

**Let's start! Which do you want to do first - Vercel or Fly.io?**


