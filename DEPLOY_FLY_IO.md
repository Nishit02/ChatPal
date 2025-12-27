# Deploy Backend to Fly.io - Simple & Free!

Fly.io is much simpler and has a great free tier!

## Step 1: Install Fly CLI

**On Windows (PowerShell as Admin):**
```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

Or download from: https://fly.io/docs/getting-started/installing-flyctl/

## Step 2: Sign Up
1. Go to https://fly.io/
2. Click "Get Started"
3. Sign up with GitHub
4. Verify email

## Step 3: Login via CLI
```powershell
fly auth login
```

## Step 4: Create Fly App
```powershell
cd backend
fly launch
```

Follow the prompts:
- App name: `chatpal-backend` (or any name)
- Region: Choose closest to you
- PostgreSQL? No
- Redis? No

## Step 5: Configure

Fly will create a `fly.toml` file. We need to update it.

## Step 6: Set Secrets (Environment Variables)
```powershell
fly secrets set PORT=5000
fly secrets set NODE_ENV=production
fly secrets set JWT_SECRET=4N3alBQXp0pyB9/HNJmcx5wj67W4BJ8sXBdScc6If4M=
fly secrets set MONGO_URI=your-mongodb-connection-string
```

## Step 7: Deploy
```powershell
fly deploy
```

## Step 8: Get URL
```powershell
fly status
```

Your backend will be at: `https://chatpal-backend.fly.dev`

---

**Much simpler than Render/Railway!**


