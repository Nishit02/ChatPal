# 🚀 How to Start Your ChatPal Server

## Quick Start Commands

### **Option 1: Start Backend Server**

Open PowerShell and run:

```powershell
cd "c:\chatgpt pal project\backend"
npm start
```

**OR for development mode (auto-restart on changes):**

```powershell
cd "c:\chatgpt pal project\backend"
npm run dev
```

### **Option 2: Start Frontend Client**

Open a **NEW PowerShell window** and run:

```powershell
cd "c:\chatgpt pal project\client"
npm run dev
```

## ✅ What You Should See

### **Backend Success Output:**
```
📋 Environment Check:
  NODE_ENV: not set (defaults to development)
  MONGO_URI: ❌ Not set (will use in-memory DB)
  JWT_SECRET: ⚠️  Not set (using default "secret" - not secure for production!)
  PORT: 5000 (default)

⚠️ MONGO_URI not set - attempting in-memory MongoDB (will fail in production)
✅ In-memory MongoDB connected (development mode)
⚠️  NOTE: Data will be lost if the server restarts!

🚀 Server running on port 5000
📡 API: http://localhost:5000/api
🔍 Health: http://localhost:5000/health
💾 Database: ✅ Connected
```

### **Frontend Success Output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🔍 Verify Server is Running

### **Test 1: Health Check**
Open your browser and go to:
```
http://localhost:5000/health
```

Should return: `{"status":"ok",...}`

### **Test 2: API Info**
Open your browser and go to:
```
http://localhost:5000/api
```

Should return: `{"message":"ChatPal API",...}`

### **Test 3: PowerShell Test**
Run this in PowerShell:
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/health" -Method GET
```

## ❌ Common Issues

### **Issue: "Port 5000 already in use"**

**Solution:**
1. Find what's using port 5000:
   ```powershell
   netstat -ano | findstr :5000
   ```
2. Kill the process (replace PID with the number from step 1):
   ```powershell
   Stop-Process -Id <PID> -Force
   ```
3. Start server again

### **Issue: "Cannot find module"**

**Solution:**
```powershell
cd "c:\chatgpt pal project\backend"
npm install
```

### **Issue: "Database connection error"**

**For Local Development:**
- This is OK! The server will use in-memory MongoDB
- Data will be lost when server restarts
- This is normal for development

**For Production:**
- Set `MONGO_URI` environment variable
- See `MONGODB_DEPLOYMENT_FIX.md` for details

### **Issue: Server starts but immediately crashes**

**Check:**
1. Open PowerShell in the backend folder
2. Run: `node server.js`
3. Look at the error message
4. Common causes:
   - Missing dependencies: Run `npm install`
   - Syntax error: Check console output
   - Port conflict: See "Port 5000 already in use" above

## 📝 Step-by-Step Startup

1. **Open PowerShell**
2. **Navigate to backend:**
   ```powershell
   cd "c:\chatgpt pal project\backend"
   ```
3. **Install dependencies (if needed):**
   ```powershell
   npm install
   ```
4. **Start server:**
   ```powershell
   npm start
   ```
5. **Wait for:**
   ```
   🚀 Server running on port 5000
   ```
6. **Open browser:**
   ```
   http://localhost:5000/health
   ```
7. **If successful, start frontend in a NEW terminal:**
   ```powershell
   cd "c:\chatgpt pal project\client"
   npm run dev
   ```

## 🎯 Success Checklist

- [ ] Backend terminal shows "Server running on port 5000"
- [ ] `http://localhost:5000/health` returns JSON
- [ ] `http://localhost:5000/api` returns API info
- [ ] Frontend opens at `http://localhost:5173`
- [ ] Login page appears

---

**Still having issues?** Check the error message in the terminal and share it for help!

