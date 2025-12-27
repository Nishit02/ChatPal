# Fix Render Build Error (Status 127)

The build is failing because the build command isn't working correctly.

## Fix the Build Command:

1. **In Render Dashboard:**
   - Click on "ChatPal" service
   - Go to "Settings" tab (left sidebar)
   - Scroll to "Build & Deploy" section

2. **Update Build Command:**
   Replace the current build command with this:

   ```bash
   npm install && cd backend && npm install && cd ../client && npm install && npm run build
   ```

3. **Verify Start Command is:**
   ```bash
   cd backend && npm start
   ```

4. **Click "Save Changes"**

5. **Render will automatically redeploy**

---

## Alternative Build Command (if above doesn't work):

Try this one:

```bash
npm install -g npm@latest && npm install && cd backend && npm install && cd ../client && npm install && npm run build
```

---

## Check Logs After Update:

1. Go to "Logs" tab
2. Watch the build process
3. Look for any errors

The error "status 127" means a command wasn't found - this should fix it!

