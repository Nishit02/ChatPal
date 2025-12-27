# Fix Build Command for Render

The build is failing because vite isn't found. Update your build command in Render:

## Go to Render Dashboard:

1. Click on your "ChatPal" service
2. Go to "Settings" tab
3. Scroll to "Build Command"
4. Replace it with this:

```
npm install -g npm@latest && cd backend && npm install && cd ../client && npm install && npm run build
```

OR use this simpler version:

```
npm install && cd backend && npm install && cd ../client && npm install && npm run build
```

5. Click "Save Changes"
6. Render will automatically redeploy

---

## Alternative: Use a build script

If the above doesn't work, we can create a build script file.

