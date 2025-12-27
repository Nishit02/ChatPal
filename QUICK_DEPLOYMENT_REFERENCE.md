# ⚡ Quick Deployment Reference

## 🎯 One-Page Checklist

### **MongoDB Atlas Setup**
```
1. Create cluster (FREE tier)
2. Create database user (copy password!)
3. Configure Network Access (allow from anywhere)
4. Get connection string
5. Format: mongodb+srv://user:pass@cluster/dbname?retryWrites=true&w=majority
```

### **Render Backend**
```
Service Type: Web Service
Root Directory: backend
Build Command: npm install
Start Command: npm start
Environment Variables:
  - MONGO_URI: (your MongoDB connection string)
  - JWT_SECRET: (random secret string)
  - NODE_ENV: production
```

### **Vercel Frontend**
```
Framework: Vite
Root Directory: client
Build Command: npm run build
Output Directory: dist
Environment Variables:
  - VITE_API_BASE_URL: (your Render backend URL)
```

---

## 🔗 URLs to Test

### Backend (Render)
- Health: `https://your-backend.onrender.com/health`
- Test MongoDB: `https://your-backend.onrender.com/api/test-mongo`
- Diagnostic: `https://your-backend.onrender.com/api/diagnostic`

### Frontend (Vercel)
- App: `https://your-app.vercel.app`

---

## 🐛 Quick Troubleshooting

| Error | Fix |
|-------|-----|
| Network error | Check `VITE_API_BASE_URL` in Vercel |
| Database not connected | Check `MONGO_URI` in Render |
| Auth required | Fix MongoDB username/password |
| Timeout | Normal for free tier (wait 30-60s) |

---

## 📚 Full Guides

- **Step-by-step:** `STEP_BY_STEP_DEPLOYMENT.md`
- **MongoDB setup:** `HOW_TO_GET_MONGO_URI.md`
- **Test locally:** `TEST_MONGODB_LOCALLY.md`

---

**Start with MongoDB connection, then backend, then frontend!**

