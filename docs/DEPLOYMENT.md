# 🚀 Deployment Guide

Learn how to deploy your Image Generator app to the web.

---

## Table of Contents

- [Preparing for Deployment](#preparing-for-deployment)
- [Vercel (Recommended)](#vercel-recommended)
- [Netlify](#netlify)
- [GitHub Pages](#github-pages)
- [Railway](#railway)
- [Environment Variables](#environment-variables)
- [Custom Domains](#custom-domains)
- [Troubleshooting](#troubleshooting-deployment)

---

## Preparing for Deployment

### 1. Build Your Project

Before deploying, create a production build:

```bash
npm run build
```

This creates an optimized `dist/` folder with your production-ready files.

### 2. Test the Build Locally

Preview the production build:

```bash
npm run preview
```

Visit `http://localhost:4173` to test.

### 3. Check Environment Variables

Ensure your API keys are properly configured for production (see [Environment Variables](#environment-variables) section).

---

## Vercel (Recommended)

[Vercel](https://vercel.com) is the easiest platform for deploying React/Vite apps.

### Method 1: Git Integration (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/image-generator.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Vite settings

3. **Add Environment Variables**
   - In project settings → Environment Variables
   - Add `VITE_GEMINI_API_KEY` with your API key
   - Deploy!

### Method 2: CLI Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Link to existing project or create new
   - Confirm settings
   - Add environment variables when prompted

### Vercel Settings

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

---

## Netlify

[Netlify](https://netlify.com) is another excellent free hosting option.

### Method 1: Drag and Drop

1. Run `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the `dist` folder to the deploy area
4. Done!

### Method 2: Git Integration

1. **Push to GitHub** (same as Vercel)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider and repository

3. **Configure Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **Add Environment Variables**
   - Site settings → Build & deploy → Environment
   - Add `VITE_GEMINI_API_KEY`

### Method 3: CLI Deployment

1. **Install Netlify CLI**
   ```bash
   npm i -g netlify-cli
   ```

2. **Login and Deploy**
   ```bash
   netlify login
   netlify init
   netlify deploy --prod
   ```

---

## GitHub Pages

Free hosting directly from your GitHub repository.

### Setup

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update `vite.config.js`**
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     base: '/image-generator/', // Your repo name
   })
   ```

3. **Add deploy script to `package.json`**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repo Settings → Pages
   - Source: "Deploy from a branch"
   - Branch: `gh-pages`

### ⚠️ Important Note

GitHub Pages doesn't support environment variables. You'll need to either:
- Build locally with the API key and deploy the built files
- Use a different hosting provider for apps with secrets

---

## Railway

[Railway](https://railway.app) offers easy deployment with environment variable support.

### Setup

1. **Push to GitHub**

2. **Connect to Railway**
   - Go to [railway.app](https://railway.app)
   - New Project → Deploy from GitHub repo

3. **Configure**
   - Add environment variables
   - Railway auto-detects Vite

4. **Deploy**
   - Automatic on every push

---

## Environment Variables

### Security Best Practices

| ✅ Do | ❌ Don't |
|-------|---------|
| Use platform's env var settings | Hardcode API keys in code |
| Use different keys per environment | Commit `.env` to git |
| Rotate keys periodically | Share keys publicly |

### Setting Environment Variables

#### Vercel
```
Project Settings → Environment Variables → Add
```

#### Netlify
```
Site Settings → Build & deploy → Environment → Add
```

#### Railway
```
Project → Variables → Add
```

### Vite Environment Variables

Remember: In Vite, environment variables must be prefixed with `VITE_`:

```
VITE_GEMINI_API_KEY=your_key_here
```

Access in code:
```javascript
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
```

---

## Custom Domains

### Vercel Custom Domain

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records:
   - Type: `CNAME`
   - Name: `@` or `www`
   - Value: `cname.vercel-dns.com`

### Netlify Custom Domain

1. Go to Site Settings → Domain management
2. Add custom domain
3. Follow DNS configuration instructions

### Free Subdomains

Both Vercel and Netlify provide free subdomains:
- Vercel: `yourproject.vercel.app`
- Netlify: `yourproject.netlify.app`

---

## Troubleshooting Deployment

### Common Issues

#### Build Fails

**Error:** `Module not found`
```bash
# Solution: Install missing dependencies
npm install
```

**Error:** `API key undefined`
```bash
# Solution: Check environment variable name matches VITE_ prefix
# Should be: VITE_GEMINI_API_KEY
```

#### Blank Page After Deploy

**Cause:** Wrong base path in Vite config

```javascript
// vite.config.js
export default defineConfig({
  base: '/', // Use '/' for custom domains
  // base: '/repo-name/', // Use this for GitHub Pages
})
```

#### API Calls Fail in Production

**Cause:** Environment variable not set in hosting platform

**Solution:** 
1. Check hosting platform's environment variables section
2. Ensure variable name matches exactly: `VITE_GEMINI_API_KEY`
3. Redeploy after adding variables

#### 404 Errors on Page Refresh

**Cause:** SPA routing not configured

**Solution for Netlify:** Create `public/_redirects`:
```
/* /index.html 200
```

**Solution for Vercel:** Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

---

## Deployment Checklist

Before deploying, verify:

- [ ] `npm run build` succeeds locally
- [ ] `npm run preview` works correctly
- [ ] No API keys in source code
- [ ] Environment variables documented
- [ ] README updated with live URL
- [ ] All features tested in production build

---

## Comparison Table

| Platform | Free Tier | Custom Domain | CI/CD | Ease |
|----------|-----------|---------------|-------|------|
| **Vercel** | ✅ Generous | ✅ Free | ✅ Auto | ⭐⭐⭐⭐⭐ |
| **Netlify** | ✅ Generous | ✅ Free | ✅ Auto | ⭐⭐⭐⭐⭐ |
| **GitHub Pages** | ✅ Unlimited | ✅ Free | ⚠️ Manual | ⭐⭐⭐ |
| **Railway** | ✅ Limited | ✅ Paid | ✅ Auto | ⭐⭐⭐⭐ |

---

<p align="center">
  <strong>Ship it! 🚢</strong><br>
  <a href="../README.md">← Back to README</a>
</p>

