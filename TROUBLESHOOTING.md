# Troubleshooting Guide

## Common Issues and Solutions

### Issue: PostCSS Tailwind Error on Dev Server

**Error Message:**
```
[plugin:vite:css] [postcss] It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin.
```

**Solution:**
This project uses **Tailwind CSS v4** which requires a different syntax.

1. **Verify package is installed:**
```bash
npm list @tailwindcss/postcss
# Should show: @tailwindcss/postcss@4.x.x
```

2. **Check `postcss.config.js`:**
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},  // ✅ Correct for v4
    // NOT: 'tailwindcss': {}     // ❌ Old syntax
  },
}
```

3. **Check `src/index.css`:**
```css
@import "tailwindcss";           /* ✅ Correct for v4 */

/* NOT these:                     ❌ Old v3 syntax */
/* @tailwind base; */
/* @tailwind components; */
/* @tailwind utilities; */
```

4. **Restart dev server:**
```bash
# Kill any running servers (Ctrl+C or killall node)
npm run dev
```

---

### Issue: Node Version Error

**Error Message:**
```
Vite requires Node.js version 20.19+ or 22.12+
```

**Solution:**
This project uses **Vite 5** which is compatible with Node 18.

1. **Verify Vite version:**
```bash
npm list vite
# Should show: vite@5.4.21
```

2. **If you have Vite 7, downgrade:**
```bash
npm install -D vite@5 @vitejs/plugin-react@4
```

3. **Restart dev server:**
```bash
npm run dev
```

---

### Issue: Images Not Displaying

**Symptoms:**
- Broken image icons on project/cert cards
- 404 errors in browser console

**Solutions:**

1. **Check file exists:**
```bash
ls -la public/thumbs/
ls -la public/certs/
```

2. **Verify JSON path starts with `/`:**
```json
{
  "thumbnail": "/thumbs/image.svg",  ✅
  "thumbnail": "thumbs/image.svg",   ❌
}
```

3. **SVG files must be valid:**
```bash
# Test by opening in browser:
# http://localhost:5173/thumbs/class-announcer.svg
```

4. **Replace placeholders with real images:**
See **ASSETS.md** for 4 methods to add images.

---

### Issue: Build Fails with TypeScript Errors

**Error Message:**
```
error TS6133: 'React' is declared but its value is never read.
```

**Solution:**
React 17+ doesn't require importing React in every file (with new JSX transform).

**Remove unused imports:**
```typescript
// ❌ Remove this if not using React directly:
import React from "react";

// ✅ Only import what you need:
import { useState } from "react";
```

---

### Issue: Styles Not Applying

**Symptoms:**
- Page appears unstyled
- No dark background
- No card layouts

**Solutions:**

1. **Verify Tailwind is imported in main.tsx:**
```typescript
// src/main.tsx
import './index.css'  // ✅ Must be imported
```

2. **Check browser console for CSS errors**

3. **Clear Vite cache and restart:**
```bash
rm -rf node_modules/.vite
npm run dev
```

4. **Rebuild from scratch:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

### Issue: Port 5173 Already in Use

**Error Message:**
```
Port 5173 is in use, trying another one...
```

**Solution:**

1. **Kill existing Vite process:**
```bash
killall node
# Or find and kill specific process:
lsof -ti:5173 | xargs kill -9
```

2. **Or use a different port:**
```bash
npx vite --port 3000
```

---

### Issue: JSON Import Errors

**Error Message:**
```
Cannot find module '../data/projects.json'
```

**Solutions:**

1. **Verify file exists:**
```bash
ls -la src/data/
```

2. **Check `tsconfig.json` has `resolveJsonModule`:**
```json
{
  "compilerOptions": {
    "resolveJsonModule": true,  // ✅ Required
  }
}
```

3. **Verify import path is correct:**
```typescript
import projects from "../data/projects.json";  // ✅
import projects from "./data/projects.json";   // ❌ (wrong path)
```

---

## Quick Reset

If everything is broken, start fresh:

```bash
# 1. Clean install
rm -rf node_modules package-lock.json dist .vite
npm install

# 2. Verify dependencies
npm list vite @tailwindcss/postcss

# 3. Check key files
cat src/index.css        # Should have: @import "tailwindcss";
cat postcss.config.js    # Should have: '@tailwindcss/postcss': {}

# 4. Restart
npm run dev
```

---

## Getting Help

If issues persist:

1. **Check the build logs:**
```bash
npm run build 2>&1 | tee build.log
```

2. **Verify your setup matches BUILD_STEPS.md**

3. **Check browser console for runtime errors:**
   - Open DevTools (F12)
   - Look in Console and Network tabs

4. **Compare your files with CHANGES.md to ensure all diffs were applied**

---

## Useful Commands

```bash
# Dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for outdated packages
npm outdated

# Fix vulnerabilities
npm audit fix

# Clear all caches
rm -rf node_modules/.vite dist
```
