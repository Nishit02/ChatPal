# Final Fix for Render Build

Use the npm scripts from root package.json instead of raw commands.

## In Render Settings:

1. Go to "Settings" tab
2. Find "Build & Deploy" section
3. **Build Command:** Use this:
   ```
   npm run build
   ```
   
4. **Start Command:** Use this:
   ```
   npm start
   ```

5. Click "Save Changes"

The root package.json already has these scripts defined, so this should work!

---

## If that doesn't work, try this Build Command:

```
npm install && npm run build
```

This will:
1. Install root dependencies (if any)
2. Run the build script which installs backend + client deps and builds

