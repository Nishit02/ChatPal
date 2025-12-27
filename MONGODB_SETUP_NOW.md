# Set Up MongoDB Atlas - Step by Step

Yes, you're absolutely right! We need MongoDB for the app to work properly. Let's set it up now!

## Step 1: Create MongoDB Atlas Account (2 minutes)

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Click "Try Free" or "Sign Up"
3. Sign up with:
   - Email: your email
   - Password: create a password
   - Or sign up with Google/GitHub
4. Click "Create account"

## Step 2: Create Free Cluster (3 minutes)

1. After signing up, you'll see "Deploy a cloud database"
2. Choose "M0 FREE" (Free tier)
3. Select a Cloud Provider: AWS (or any)
4. Select a Region: Choose closest to you (e.g., `us-east-1` or `us-west-2`)
5. Click "Create" (bottom right)
6. Wait 3-5 minutes for cluster to be created

## Step 3: Create Database User (2 minutes)

1. While cluster is creating, click "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Authentication Method: "Password"
4. Username: `chatpal` (or any name)
5. Password: Click "Autogenerate Secure Password" (SAVE THIS PASSWORD!)
6. Database User Privileges: "Atlas admin" (default)
7. Click "Add User"

**⚠️ IMPORTANT: Save the username and password! You'll need them!**

## Step 4: Whitelist IP Addresses (1 minute)

1. Click "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
   - This allows Render to connect
4. Click "Confirm"

## Step 5: Get Connection String (2 minutes)

1. Go back to "Database" (left sidebar)
2. Click "Connect" button on your cluster
3. Choose "Connect your application"
4. Driver: "Node.js"
5. Version: "5.5 or later"
6. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
7. Replace `<username>` with your database username (e.g., `chatpal`)
8. Replace `<password>` with your database password
9. Add database name at the end: `?retryWrites=true&w=majority` → `chatpal?retryWrites=true&w=majority`

**Final connection string should look like:**
```
mongodb+srv://chatpal:yourpassword@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
```

## Step 6: Add to Render

1. Go to your Render dashboard
2. Click on "ChatPal" service
3. Go to "Environment" tab
4. Click "Add Environment Variable"
5. Add:
   - **Key:** `MONGO_URI`
   - **Value:** Your connection string (the one you just created)
6. Click "Save"
7. Render will automatically redeploy

## ✅ Done!

Now your app will:
- ✅ Save user accounts permanently
- ✅ Save all messages
- ✅ Save chats and groups
- ✅ Work properly even after server restarts

---

**Need help?** Tell me which step you're on and I'll guide you!

