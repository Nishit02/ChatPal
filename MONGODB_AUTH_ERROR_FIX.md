# Fix: MongoDB "auth required" Error

## Error Message
```
Internal server error: auth required, correlationID = 188298bdb2bf15ba15a0020d
```

## What This Means
This is a **MongoDB Atlas authentication error**. The database credentials in your `MONGO_URI` are incorrect or the database user doesn't exist.

## Root Causes

1. **Wrong Username/Password**: The username or password in `MONGO_URI` doesn't match MongoDB Atlas
2. **User Deleted**: The database user was deleted from MongoDB Atlas
3. **Password Changed**: The database user's password was changed but `MONGO_URI` wasn't updated
4. **Special Characters Not Encoded**: Password contains special characters that need URL encoding
5. **Wrong Database Name**: The database name in the connection string is incorrect

## How to Fix

### Step 1: Verify Database User in MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Select your project
3. Click **Database Access** (left sidebar)
4. Check if your database user exists
5. If user doesn't exist, create a new one:
   - Click **Add New Database User**
   - Choose **Password** authentication
   - Enter username (e.g., `chatpal-admin`)
   - Click **Autogenerate Secure Password** or create your own
   - **IMPORTANT**: Copy the password immediately!
   - Select **Atlas Admin** for privileges
   - Click **Add User**

### Step 2: Get Correct Connection String

1. In MongoDB Atlas, go to your cluster
2. Click **Connect**
3. Choose **Drivers**
4. Select **Node.js** and latest version
5. Copy the connection string
6. It will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 3: Replace Credentials

1. Replace `<username>` with your actual MongoDB username
2. Replace `<password>` with your actual MongoDB password
3. **IMPORTANT**: If password has special characters, URL-encode them:
   - `@` → `%40`
   - `#` → `%23`
   - `%` → `%25`
   - `&` → `%26`
   - `/` → `%2F`
   - `?` → `%3F`
   - `=` → `%3D`
   - `+` → `%2B`
   - ` ` (space) → `%20`

### Step 4: Add Database Name

Add your database name before the `?`:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
                                                                    ^^^^^^^^
                                                                    Add your DB name here
```

### Step 5: Update MONGO_URI in Render

1. Go to Render Dashboard → Your Backend Service
2. Click **Environment** tab
3. Find `MONGO_URI` variable
4. Click **Edit** (or delete and recreate)
5. Paste your corrected connection string
6. Click **Save Changes**
7. Render will automatically redeploy

### Step 6: Verify Fix

1. After redeploy, check Render logs
2. You should see: `✅ MongoDB Atlas connected`
3. If you still see errors, check:
   - Connection string format
   - Username/password correctness
   - Database name

## Example: Fixing Special Characters

**If your password is:** `MyP@ss#123`

**URL-encoded password:** `MyP%40ss%23123`

**Connection string:**
```
mongodb+srv://chatpal-admin:MyP%40ss%23123@cluster0.xxxxx.mongodb.net/chatpal?retryWrites=true&w=majority
```

## Quick Checklist

- [ ] Database user exists in MongoDB Atlas → Database Access
- [ ] Username in connection string matches Atlas username
- [ ] Password in connection string matches Atlas password
- [ ] Special characters in password are URL-encoded
- [ ] Database name is included in connection string (before `?`)
- [ ] `MONGO_URI` is updated in Render environment variables
- [ ] Service has been redeployed after updating `MONGO_URI`
- [ ] Render logs show "✅ MongoDB Atlas connected"

## Testing Your Connection String

You can test your connection string using MongoDB Compass or `mongosh`:

```bash
mongosh "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/chatpal"
```

If it connects successfully, the connection string is correct.

## Still Having Issues?

1. **Double-check credentials** in MongoDB Atlas → Database Access
2. **Reset the password** if unsure - create a new password and update `MONGO_URI`
3. **Check Network Access** - Make sure `0.0.0.0/0` is allowed
4. **Check Render logs** for the exact error message
5. **Verify connection string format** - no extra spaces or line breaks

## Common Mistakes

❌ **Wrong:** `mongodb+srv://user@pass@cluster0.xxxxx.mongodb.net/chatpal`
- Password with `@` not encoded

❌ **Wrong:** `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/chatpal`
- Still has placeholder text

❌ **Wrong:** `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net?retryWrites=true&w=majority`
- Missing database name

✅ **Correct:** `mongodb+srv://chatpal-admin:SecurePass123@cluster0.abc123.mongodb.net/chatpal?retryWrites=true&w=majority`
- Username and password replaced
- Database name included
- Special characters encoded if needed

