# 🔧 Troubleshooting Guide

Solutions to common issues you might encounter.

---

## Table of Contents

- [Installation Issues](#installation-issues)
- [API Key Problems](#api-key-problems)
- [Image Generation Errors](#image-generation-errors)
- [Build & Deployment Issues](#build--deployment-issues)
- [Styling Problems](#styling-problems)
- [Browser Issues](#browser-issues)
- [Getting Help](#getting-help)

---

## Installation Issues

### Node.js Version Error

**Error:**
```
error This project requires Node.js version >= 18
```

**Solution:**
1. Check your Node version:
   ```bash
   node --version
   ```
2. If below v18, update Node.js:
   - Using nvm: `nvm install 18 && nvm use 18`
   - Or download from [nodejs.org](https://nodejs.org/)

---

### npm install Fails

**Error:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Use legacy peer deps (last resort):**
   ```bash
   npm install --legacy-peer-deps
   ```

---

### Permission Errors

**Error:**
```
EACCES: permission denied
```

**Solutions:**

1. **Don't use sudo with npm** — it causes more problems

2. **Fix npm permissions:**
   ```bash
   mkdir ~/.npm-global
   npm config set prefix '~/.npm-global'
   export PATH=~/.npm-global/bin:$PATH
   ```

3. **On Mac/Linux, use nvm:**
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   nvm install node
   ```

---

## API Key Problems

### "API key not valid" Error

**Error:**
```
Error: API key not valid. Please pass a valid API key.
```

**Solutions:**

1. **Check your .env file exists** in the project root

2. **Verify the variable name is correct:**
   ```
   VITE_GEMINI_API_KEY=your_key_here
   ```
   ⚠️ Must start with `VITE_`

3. **No quotes around the key:**
   ```
   ✅ VITE_GEMINI_API_KEY=AIzaSy...
   ❌ VITE_GEMINI_API_KEY="AIzaSy..."
   ```

4. **Restart the dev server** after changing .env:
   ```bash
   # Stop the server (Ctrl+C), then:
   npm run dev
   ```

5. **Regenerate your API key** at [aistudio.google.com](https://aistudio.google.com/apikey)

---

### API Key Not Loading

**Symptom:** `import.meta.env.VITE_GEMINI_API_KEY` is `undefined`

**Solutions:**

1. **Check file location:** `.env` must be in the project root (same level as `package.json`)

2. **Check file name:** Must be exactly `.env` (not `.env.txt` or `env`)

3. **Verify content:**
   ```bash
   cat .env
   ```

4. **Hard refresh the browser:** Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

---

### Rate Limit Exceeded

**Error:**
```
429 Too Many Requests
```

**Solutions:**

1. **Wait a few minutes** before trying again

2. **Reduce request frequency** — don't spam the generate button

3. **Check API quotas** in [Google AI Studio](https://aistudio.google.com/)

---

## Image Generation Errors

### "No image was generated"

**Error:**
```
Error: No image was generated
```

**Possible Causes:**

1. **Prompt was too short or vague**
   - ❌ "cat"
   - ✅ "A fluffy orange cat sitting on a windowsill, afternoon sunlight"

2. **Content policy violation**
   - The AI refuses certain content types
   - Try a different, appropriate prompt

3. **API temporarily unavailable**
   - Wait and try again

---

### Image Takes Too Long

**Symptom:** Loading spinner shows for more than 60 seconds

**Solutions:**

1. **Check your internet connection**

2. **Try a simpler prompt**

3. **Refresh the page and try again**

4. **Check Google AI status** for outages

---

### Blank or Broken Image

**Symptom:** Image container shows but image doesn't display

**Solutions:**

1. **Check browser console** for errors (F12 → Console)

2. **Verify the base64 data** is being received correctly

3. **Try a different browser**

---

## Build & Deployment Issues

### Build Fails

**Error:**
```
[vite]: Rollup failed to resolve import
```

**Solutions:**

1. **Check import paths** — they're case-sensitive on Linux/Mac

2. **Verify all files exist** that are being imported

3. **Clear Vite cache:**
   ```bash
   rm -rf node_modules/.vite
   npm run build
   ```

---

### Environment Variables Missing in Production

**Symptom:** Works locally but fails when deployed

**Solutions:**

1. **Add env vars to hosting platform:**
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Build & deploy → Environment

2. **Use correct naming:**
   ```
   VITE_GEMINI_API_KEY  (not GEMINI_API_KEY)
   ```

3. **Redeploy** after adding variables

---

### Blank Page After Deployment

**Symptom:** Deployment succeeds but page is white

**Solutions:**

1. **Check browser console** for errors

2. **Verify base path in vite.config.js:**
   ```javascript
   // For custom domain or Vercel/Netlify:
   base: '/'
   
   // For GitHub Pages:
   base: '/your-repo-name/'
   ```

3. **Check that all files were uploaded**

---

## Styling Problems

### Styles Not Applying

**Symptom:** CSS changes don't show up

**Solutions:**

1. **Hard refresh:** Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

2. **Check CSS import:**
   ```javascript
   import './Component.css';  // Must import in the component
   ```

3. **Check class names** match between JSX and CSS

4. **Clear browser cache**

---

### Fonts Not Loading

**Symptom:** Fallback fonts showing instead of custom fonts

**Solutions:**

1. **Check internet connection** (Google Fonts requires internet)

2. **Verify the @import in index.css:**
   ```css
   @import url('https://fonts.googleapis.com/css2?family=...');
   ```

3. **Check for CSS errors** that might break the stylesheet

---

### Animations Not Working

**Symptom:** Elements aren't animating

**Solutions:**

1. **Check for reduced motion preference:**
   ```css
   @media (prefers-reduced-motion: reduce) {
     * {
       animation: none !important;
     }
   }
   ```

2. **Verify animation syntax** in CSS

3. **Check browser compatibility** at [caniuse.com](https://caniuse.com/)

---

## Browser Issues

### CORS Errors

**Error:**
```
Access to fetch has been blocked by CORS policy
```

**Solutions:**

1. **This shouldn't happen with Gemini API** — if it does, check you're using the official SDK

2. **Verify API endpoint** is correct

3. **Check for browser extensions** blocking requests

---

### Works in Chrome but Not Safari

**Solutions:**

1. **Check for unsupported CSS features**

2. **Verify JavaScript compatibility**

3. **Test in Safari developer tools** for specific errors

---

### Mobile Display Issues

**Solutions:**

1. **Check viewport meta tag** in `index.html`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```

2. **Test responsive breakpoints** in browser dev tools

3. **Verify touch events** are working

---

## Getting Help

### Debug Checklist

Before asking for help, check:

- [ ] Console for errors (F12 → Console)
- [ ] Network tab for failed requests
- [ ] .env file exists and has correct format
- [ ] Dev server was restarted after changes
- [ ] All dependencies installed (`npm install`)

### Where to Get Help

| Resource | Best For |
|----------|----------|
| [Stack Overflow](https://stackoverflow.com) | Specific code errors |
| [React Discord](https://discord.gg/reactiflux) | React questions |
| [Google AI Forum](https://discuss.ai.google.dev/) | Gemini API issues |
| [GitHub Issues](https://github.com) | Bug reports |

### How to Ask Good Questions

Include:
1. **What you're trying to do**
2. **What actually happens**
3. **Error messages** (full text)
4. **Code snippets** (relevant parts)
5. **What you've already tried**

---

## Quick Fixes Reference

| Problem | Quick Fix |
|---------|-----------|
| npm install fails | `rm -rf node_modules && npm install` |
| API key not working | Restart dev server, check .env |
| Styles not updating | Hard refresh (Cmd+Shift+R) |
| Build fails | `rm -rf node_modules/.vite && npm run build` |
| Page blank after deploy | Check base path in vite.config.js |
| Rate limited | Wait 1-2 minutes |

---

<p align="center">
  <strong>Still stuck? Don't give up! 💪</strong><br>
  <a href="../README.md">← Back to README</a>
</p>

