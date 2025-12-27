# Deploy Frontend to Vercel - Step by Step

## Step 1: Sign Up (1 minute)
1. Go to https://vercel.com/
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel
5. You're in!

## Step 2: Import Project (2 minutes)
1. Click "Add New..." button (top right)
2. Click "Project"
3. You'll see your GitHub repositories
4. Find: `pilka022/chatpal-app`
5. Click "Import" next to it

## Step 3: Configure Project (2 minutes)

**IMPORTANT SETTINGS:**

1. **Framework Preset:** 
   - Should auto-detect "Vite"
   - If not, select "Vite" or "Other"

2. **Root Directory:**
   - Click "Edit" next to it
   - Change from `.` to `client` ⚠️ THIS IS CRITICAL!
   - This tells Vercel to build from the `client` folder

3. **Build Command:**
   - Should be: `npm run build` (auto-detected)
   - If not, set it to: `npm run build`

4. **Output Directory:**
   - Should be: `dist` (auto-detected)
   - If not, set it to: `dist`

5. **Install Command:**
   - Should be: `npm install` (auto-detected)

## Step 4: Environment Variables (1 minute)

1. Scroll down to "Environment Variables"
2. Click "Add"
3. Add:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://your-backend.railway.app` (we'll update this later after backend is deployed)
   - **Environments:** Check all (Production, Preview, Development)
4. Click "Save"

## Step 5: Deploy! (2 minutes)

1. Click "Deploy" button (bottom)
2. Watch the build process
3. Wait 2-3 minutes
4. You'll get a URL like: `https://chatpal-app.vercel.app`
5. ✅ Frontend is live!

---

## After Backend is Deployed:

1. Go back to Vercel → Your project → Settings → Environment Variables
2. Update `VITE_API_URL` with your actual backend URL
3. Redeploy (or it auto-updates)

---

**Ready? Let's start with Step 1!**


