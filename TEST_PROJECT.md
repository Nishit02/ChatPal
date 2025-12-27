# 🧪 How to Test Your ChatPal Project

## ✅ Step-by-Step Testing Guide

### **Step 1: Start the Backend Server**

1. Open a terminal in the project root
2. Navigate to the backend folder:
   ```powershell
   cd backend
   ```
3. Install dependencies (if not already installed):
   ```powershell
   npm install
   ```
4. Start the server:
   ```powershell
   npm start
   ```
   OR for development with auto-reload:
   ```powershell
   npm run dev
   ```

**✅ Expected Output:**
```
🚀 Server running on port 5000
📡 API: http://localhost:5000/api
🔍 Health: http://localhost:5000/health
💾 Database: ✅ Connected (or ⚠️ In-memory for development)
```

### **Step 2: Start the Frontend Client**

1. Open a **NEW terminal** (keep backend running)
2. Navigate to the client folder:
   ```powershell
   cd client
   ```
3. Install dependencies (if not already installed):
   ```powershell
   npm install
   ```
4. Start the frontend:
   ```powershell
   npm run dev
   ```

**✅ Expected Output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### **Step 3: Test Login/Registration**

1. Open your browser and go to: `http://localhost:5173`
2. You should see the **Login/Register page**

#### **Test Registration:**
- Click "Sign Up" or switch to registration
- Fill in:
  - **Full Name**: Your name
  - **Username**: unique username (e.g., "testuser123")
  - **Email**: your email (optional but recommended)
  - **Phone Number**: your phone (optional but recommended)
  - **Password**: at least 6 characters
- Click "Register"

**✅ Expected Result:**
- Success message appears
- You're automatically logged in
- You see the chat interface

#### **Test Login:**
- If you already registered, use:
  - **Identifier**: Your username, email, or phone number
  - **Password**: Your password
- Click "Login"

**✅ Expected Result:**
- Success message appears
- You're redirected to the chat interface
- You see your profile and chat list

### **Step 4: Verify Backend API Endpoints**

Open a browser or use Postman/curl to test:

1. **Health Check:**
   ```
   http://localhost:5000/health
   ```
   Should return: `{"status":"ok",...}`

2. **API Info:**
   ```
   http://localhost:5000/api
   ```
   Should return: `{"message":"ChatPal API",...}`

3. **Diagnostic:**
   ```
   http://localhost:5000/api/diagnostic
   ```
   Should show database connection status

### **Step 5: Test Core Features**

#### ✅ **Chat Features:**
1. **Search for Users:**
   - Click "Add Friends" or search icon
   - Type a username or name
   - Verify users appear in search results

2. **Create a Chat:**
   - Click on a user from search results
   - A new chat should be created
   - Chat window should open

3. **Send Messages:**
   - Type a message in the input box
   - Press Enter or click Send
   - Message should appear in the chat

4. **Send Files/Images:**
   - Click the attachment/paperclip icon
   - Select an image or file
   - File should upload and appear in chat

#### ✅ **Real-time Features:**
- Open the app in **two different browsers** (or incognito windows)
- Register/login as two different users
- Send messages between them
- Messages should appear **instantly** in both windows

### **Step 6: Check for Errors**

#### **Backend Console:**
Look for:
- ❌ Any red error messages
- ✅ Green success messages
- 📨 Request logs showing API calls

#### **Frontend Console (Browser DevTools):**
1. Press `F12` to open Developer Tools
2. Go to **Console** tab
3. Look for:
   - ❌ Red error messages
   - ⚠️ Yellow warnings
   - ✅ Network requests (check Network tab)

#### **Common Issues:**

**Issue: "Network Error"**
- ✅ Check backend is running on port 5000
- ✅ Check frontend API URL in `client/src/services/api.js`
- ✅ Check CORS settings in backend

**Issue: "Database connection failed"**
- ✅ For local development: This is OK if using in-memory DB
- ✅ For production: Set `MONGO_URI` in environment variables

**Issue: "Login not working"**
- ✅ Check backend console for errors
- ✅ Verify user exists in database
- ✅ Check password is correct

### **Step 7: Verify All Fixed Issues**

✅ **Check these are working:**
- [ ] Login works without errors
- [ ] Registration creates new users
- [ ] Chat list loads after login
- [ ] Messages send and receive
- [ ] Unread badges appear and disappear
- [ ] File/image uploads work
- [ ] User search works
- [ ] Real-time messaging works (Socket.IO)

## 🐛 If Something Doesn't Work

1. **Check the logs:**
   - Backend terminal output
   - Browser console (F12)
   - Network tab in browser DevTools

2. **Verify environment:**
   - Backend is running on port 5000
   - Frontend is running on port 5173
   - No port conflicts

3. **Restart services:**
   - Stop both servers (Ctrl+C)
   - Start backend first
   - Then start frontend

4. **Clear browser cache:**
   - Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

## 📊 Quick Health Check

Run these in your browser to verify backend:

1. `http://localhost:5000/health` - Should show `{"status":"ok"}`
2. `http://localhost:5000/api/diagnostic` - Should show database status
3. `http://localhost:5000/api` - Should show API endpoints

## ✨ Success Indicators

You'll know everything is working when:
- ✅ Backend starts without errors
- ✅ Frontend loads the login page
- ✅ You can register a new account
- ✅ You can login with your account
- ✅ Chat interface loads after login
- ✅ You can send and receive messages
- ✅ Real-time updates work (messages appear instantly)

---

**Need Help?** Check the console logs and error messages - they will tell you exactly what's wrong!

