# How to Get Your MongoDB Atlas Connection String (MONGO_URI)

## Step-by-Step Guide

### Step 1: Go to MongoDB Atlas
1. Open https://cloud.mongodb.com
2. Sign in to your account

### Step 2: Select Your Cluster
1. If you don't have a cluster yet:
   - Click **"Build a Database"** or **"Create"**
   - Choose **FREE (M0) Shared** tier
   - Select a cloud provider and region (choose closest to you)
   - Click **"Create"** and wait 2-3 minutes

2. If you already have a cluster:
   - Click on your cluster name in the dashboard

### Step 3: Get Your Connection String
1. Click the **"Connect"** button on your cluster
2. You'll see several connection options - choose **"Drivers"**
3. Select:
   - **Driver:** Node.js
   - **Version:** Latest (usually 5.5 or later)
4. You'll see a connection string that looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 4: Replace Username and Password
1. **If you haven't created a database user yet:**
   - Go to **Database Access** (left sidebar)
   - Click **"Add New Database User"**
   - Choose **"Password"** authentication
   - Enter a username (e.g., `chatpal-admin`)
   - Click **"Autogenerate Secure Password"** or create your own
   - **IMPORTANT:** Copy the password immediately - you won't see it again!
   - Select **"Atlas Admin"** for user privileges
   - Click **"Add User"**

2. **Replace in connection string:**
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password
   - **IMPORTANT:** If your password has special characters (like `@`, `#`, `%`), you need to URL-encode them:
     - `@` becomes `%40`
     - `#` becomes `%23`
     - `%` becomes `%25`
     - `&` becomes `%26`
     - etc.

### Step 5: Add Database Name
Add your database name after the cluster URL and before the `?`:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
                                                                    ^^^^^^^^
                                                                    Add your DB name here
```

**Common database names:**
- `chatpal` (recommended)
- `chatapp`
- `mychatapp`

### Step 6: Final Connection String Format
Your final connection string should look like:
```
mongodb+srv://chatpal-admin:MySecurePassword123@cluster0.abc123.mongodb.net/chatpal?retryWrites=true&w=majority
```

**Breakdown:**
- `mongodb+srv://` - Protocol
- `chatpal-admin` - Your username
- `MySecurePassword123` - Your password (URL-encoded if needed)
- `cluster0.abc123.mongodb.net` - Your cluster address
- `chatpal` - Your database name
- `?retryWrites=true&w=majority` - Connection options (keep these)

## Example with Special Characters

If your password is `P@ssw0rd#123`:
- URL-encoded: `P%40ssw0rd%23123`
- Connection string: `mongodb+srv://username:P%40ssw0rd%23123@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority`

## Quick Checklist

- [ ] MongoDB Atlas account created
- [ ] Cluster created (FREE tier is fine)
- [ ] Database user created with username and password
- [ ] Password copied (you won't see it again!)
- [ ] Network Access configured (allow `0.0.0.0/0` for testing)
- [ ] Connection string copied with username, password, and database name
- [ ] Special characters in password are URL-encoded

## Common Mistakes to Avoid

❌ **Wrong:** `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
- Missing database name

❌ **Wrong:** `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority`
- Still has `<username>` and `<password>` placeholders

❌ **Wrong:** `mongodb+srv://user@pass@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority`
- Password with `@` not URL-encoded (should be `%40`)

✅ **Correct:** `mongodb+srv://chatpal-admin:SecurePass123@cluster0.abc123.mongodb.net/chatpal?retryWrites=true&w=majority`
- Username and password replaced
- Database name included
- Special characters encoded if needed

## Where to Add This in Render

1. Go to Render Dashboard → Your Backend Service
2. Go to **Environment** tab
3. Click **Add Environment Variable**
4. **Key:** `MONGO_URI`
5. **Value:** Paste your complete connection string
6. Click **Save Changes**
7. Render will automatically redeploy

## Test Your Connection String

You can test if your connection string works by:
1. Using MongoDB Compass (desktop app)
2. Using `mongosh` command line tool
3. Or just deploy to Render and check the logs - you should see "✅ MongoDB Atlas connected"

## Need Help?

If you're stuck:
1. Check MongoDB Atlas → Database Access to verify your user exists
2. Check MongoDB Atlas → Network Access to ensure IPs are allowed
3. Check Render logs for specific error messages
4. Make sure there are no extra spaces in the connection string

