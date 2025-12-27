# ⚡ Quick Fix for Vercel Deployment

## 🚨 Immediate Fix (2 minutes)

### **Problem:**
Account creation fails because frontend can't connect to backend.

### **Solution:**

1. **Go to Vercel Dashboard:**
   - Visit: https://vercel.com/dashboard
   - Click on your project

2. **Add Environment Variable:**
   - Settings → Environment Variables
   - Click **Add New**
   - **Name**: `VITE_API_BASE_URL`
   - **Value**: `https://chatpal-backend.onrender.com`
   - **Environments**: ✅ Production ✅ Preview ✅ Development
   - Click **Save**

3. **Redeploy:**
   - Go to **Deployments** tab
   - Click **⋯** on latest deployment
   - Click **Redeploy**

4. **Test:**
   - Wait 2-3 minutes for deployment
   - Visit: https://chat-pal-three.vercel.app/
   - Open DevTools (F12) → Console
   - Should see: `🌐 API Base URL: https://chatpal-backend.onrender.com`
   - Try creating account - should work! ✅

## ✅ Verification

After redeploy, check browser console (F12):
- ✅ Should see: `🌐 API Base URL: https://chatpal-backend.onrender.com`
- ❌ If you see: `🌐 API Base URL: http://localhost:5000` → Environment variable not set correctly

---

**That's it!** The account creation should work after this fix.

