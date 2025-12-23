# 🚀 Pain-to-Pixel - Vercel Deployment Guide

## Overview

Deploy both **frontend** (React/Vite) and **backend** (FastAPI) to Vercel.

- **Frontend:** Vercel (automatic deployment from GitHub)
- **Backend:** Vercel Serverless Functions (Python)
- **Database:** Optional (Firebase/PostgreSQL)

---

## Prerequisites

1. **Vercel Account** - Sign up at https://vercel.com
2. **GitHub Account** - Push code to GitHub
3. **Git installed** locally
4. **Node.js** installed locally

---

## Step 1: Prepare GitHub Repository

### 1.1 Initialize Git Repository

```bash
cd "c:\Users\HP\Downloads\pain to pixel"
git init
git add .
git commit -m "Initial commit: Pain-to-Pixel MVP"
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Create repository: `pain-to-pixel`
3. Copy the commands GitHub shows you:

```bash
git remote add origin https://github.com/YOUR_USERNAME/pain-to-pixel.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Vercel

### 2.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 2.2 Deploy Backend

```bash
cd backend
vercel
```

Follow the prompts:
- Link to GitHub project? **yes**
- Use existing project? **no**
- Project name: `pain-to-pixel-backend`
- Directory: `backend`
- Framework: Select **Other**
- Build command: Leave blank
- Output directory: Leave blank

### 2.3 Configure Environment Variables

After deployment, go to https://vercel.com/dashboard:

1. Select `pain-to-pixel-backend` project
2. Go to **Settings** → **Environment Variables**
3. Add:
   - **FRONTEND_URL**: `https://your-frontend.vercel.app` (you'll update this after frontend deployment)
   - **ENVIRONMENT**: `production`

### 2.4 Get Backend URL

After deployment, you'll see:
```
✓ Production: https://pain-to-pixel-backend.vercel.app
```

**Save this URL** - you'll need it for the frontend.

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Deploy Frontend

```bash
cd frontend
vercel
```

Follow the prompts:
- Link to GitHub project? **yes**
- Use existing project? **no**
- Project name: `pain-to-pixel`
- Directory: `frontend`
- Framework: **Vite**
- Build command: Leave blank (auto-detected)
- Output directory: Leave blank (auto-detected)

### 3.2 Configure Environment Variables

After deployment, go to https://vercel.com/dashboard:

1. Select `pain-to-pixel` project
2. Go to **Settings** → **Environment Variables**
3. Add:
   - **VITE_API_URL**: `https://pain-to-pixel-backend.vercel.app`
   - **VITE_APP_NAME**: `Pain-to-Pixel`
   - **VITE_ENVIRONMENT**: `production`

### 3.3 Redeploy After Environment Changes

After adding environment variables, redeploy:

```bash
vercel --prod
```

### 3.4 Get Frontend URL

After deployment, you'll see:
```
✓ Production: https://pain-to-pixel.vercel.app
```

---

## Step 4: Update Backend CORS

### 4.1 Update Backend Environment Variable

Now that you have the frontend URL:

1. Go to **pain-to-pixel-backend** project on Vercel
2. **Settings** → **Environment Variables**
3. Update **FRONTEND_URL**: `https://pain-to-pixel.vercel.app`
4. Click **Save**

### 4.2 Redeploy Backend

```bash
cd backend
vercel --prod
```

---

## Step 5: Test Production Deployment

### Test Frontend
1. Visit: https://pain-to-pixel.vercel.app
2. Record audio
3. Check that API call succeeds (no CORS error)
4. Verify results display

### Test Backend API
1. Visit: https://pain-to-pixel-backend.vercel.app/health
2. Should return: `{"status":"ok"}`
3. Visit: https://pain-to-pixel-backend.vercel.app/docs
4. See interactive API documentation

---

## Step 6: Set Up Automatic Deployments

### 6.1 Connect GitHub (Auto-Deploy)

Both projects should auto-connect to GitHub on first deploy.

If not:
1. Go to Vercel project settings
2. **Git** → **Connected Git Repository**
3. Select your GitHub repo
4. Save

### 6.2 Enable Auto-Deploy on Push

1. **Settings** → **Git**
2. **Deploy on Push** → Toggle ON
3. Now every push to `main` auto-deploys!

---

## Troubleshooting

### Issue: CORS Error in Frontend

**Problem:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
1. Check backend environment variable `FRONTEND_URL`
2. Ensure it matches your frontend URL exactly
3. Redeploy backend: `vercel --prod`

### Issue: API Returns 404

**Problem:** `POST /api/process-pain 404 Not Found`

**Solution:**
1. Verify backend URL in frontend environment variables
2. Check `VITE_API_URL` is set correctly
3. Redeploy frontend: `vercel --prod`

### Issue: Build Fails

**Problem:** Build fails on Vercel

**Solution:**
```bash
# Test locally first
npm run build

# Check for errors
npm run lint

# Push to GitHub to trigger Vercel rebuild
git push origin main
```

### Issue: Environment Variables Not Applied

**Problem:** Changes to env variables don't take effect

**Solution:**
1. Add/update env variable on Vercel
2. Manually redeploy: `vercel --prod`
3. Or wait for next push to main

---

## Architecture After Deployment

```
┌─────────────────────────────────────┐
│   pain-to-pixel.vercel.app          │
│   (Frontend - React/Vite)           │
└──────────────┬──────────────────────┘
               │ VITE_API_URL
               ▼
┌─────────────────────────────────────┐
│ pain-to-pixel-backend.vercel.app    │
│ (Backend - FastAPI Serverless)      │
└─────────────────────────────────────┘
```

---

## Environment Variables Reference

### Frontend (.env.production)
```
VITE_API_URL=https://pain-to-pixel-backend.vercel.app
VITE_APP_NAME=Pain-to-Pixel
VITE_ENVIRONMENT=production
VITE_ENABLE_PDF_EXPORT=false
VITE_ENABLE_HISTORY=false
VITE_ENABLE_ANALYTICS=false
```

### Backend (.env.production)
```
FRONTEND_URL=https://pain-to-pixel.vercel.app
ENVIRONMENT=production
MOCK_PROCESSING_DELAY=2
MAX_AUDIO_DURATION=300
MAX_FILE_SIZE=25000000
```

---

## Monitoring & Logs

### View Frontend Logs
1. Go to pain-to-pixel project on Vercel
2. **Deployments** → Select latest
3. **Logs** tab

### View Backend Logs
1. Go to pain-to-pixel-backend project on Vercel
2. **Deployments** → Select latest
3. **Logs** tab

### Check Deployment Status
- Frontend: https://vercel.com/YOUR_USERNAME/pain-to-pixel
- Backend: https://vercel.com/YOUR_USERNAME/pain-to-pixel-backend

---

## Custom Domain (Optional)

### Add Custom Domain

1. Go to Vercel project
2. **Settings** → **Domains**
3. Add your domain (e.g., `paintopixel.com`)
4. Follow DNS setup instructions
5. Update backend CORS accordingly

---

## Cost & Limits

### Free Tier
- ✅ Unlimited serverless function invocations
- ✅ 100 GB bandwidth per month
- ✅ Auto-HTTPS
- ⚠️ Functions limited to 10 seconds execution time

### Paid Tiers
- Pro: $20/month (more concurrent executions)
- Enterprise: Custom pricing

### Note for Pain-to-Pixel
- Mock processing takes 2 seconds ✅ (within 10 sec limit)
- Real Vertex AI calls may timeout ⚠️ (upgrade to Pro)

---

## Next Steps

### After Deployment
1. Test audio recording → diagnosis flow
2. Monitor logs for errors
3. Integrate real Vertex AI APIs
4. Add database for storing reports
5. Set up analytics/error tracking

### Production Improvements
1. Add authentication (Firebase/Auth0)
2. Add database (PostgreSQL/MongoDB)
3. Set up error tracking (Sentry)
4. Configure CDN for images
5. Add rate limiting
6. Monitor performance

---

## Quick Commands Reference

```bash
# Deploy entire project to Vercel
vercel --prod

# Deploy specific folder
cd backend && vercel --prod
cd frontend && vercel --prod

# View logs
vercel logs

# List all deployments
vercel list

# Remove environment variable
vercel env rm VARIABLE_NAME

# Set environment variable
vercel env add VARIABLE_NAME
```

---

## Support

- **Vercel Docs:** https://vercel.com/docs
- **FastAPI Serverless:** https://vercel.com/docs/functions/serverless-functions
- **React/Vite Guide:** https://vercel.com/docs/frameworks/vite

---

**Deployment Status: ✅ Ready for Production**

Your Pain-to-Pixel MVP is now live on Vercel! 🚀
