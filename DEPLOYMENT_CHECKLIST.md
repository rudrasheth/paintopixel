# ✅ Pain-to-Pixel Vercel Deployment Checklist

## Pre-Deployment (Local)

- [ ] Install Vercel CLI: `npm install -g vercel`
- [ ] Install Git: https://git-scm.com/download/win
- [ ] Create GitHub account: https://github.com
- [ ] Create Vercel account: https://vercel.com
- [ ] Test locally - both backend and frontend work

```bash
# Terminal 1
cd backend && python main.py

# Terminal 2
cd frontend && npm run dev

# Browser: http://localhost:5173
```

---

## GitHub Setup

- [ ] Initialize Git repository
```bash
cd "c:\Users\HP\Downloads\pain to pixel"
git init
git add .
git commit -m "Initial commit: Pain-to-Pixel MVP"
```

- [ ] Create repository on GitHub: https://github.com/new
- [ ] Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/pain-to-pixel.git
git branch -M main
git push -u origin main
```

---

## Backend Deployment

- [ ] Navigate to backend folder
```bash
cd backend
```

- [ ] Install Vercel CLI globally (if not done)
```bash
npm install -g vercel
```

- [ ] Deploy backend
```bash
vercel
```

Follow prompts:
- Link to GitHub? → **yes**
- Existing project? → **no**
- Project name? → `pain-to-pixel-backend`
- Directory? → Keep default
- Framework? → **Other**
- Build command? → Leave blank
- Output directory? → Leave blank

- [ ] **SAVE BACKEND URL** (e.g., https://pain-to-pixel-backend.vercel.app)

---

## Backend Environment Variables

1. [ ] Go to https://vercel.com/dashboard
2. [ ] Select `pain-to-pixel-backend` project
3. [ ] Go to **Settings** → **Environment Variables**
4. [ ] Add these variables:

| Key | Value |
|-----|-------|
| FRONTEND_URL | `https://your-frontend.vercel.app` (update after frontend deploy) |
| ENVIRONMENT | `production` |
| MOCK_PROCESSING_DELAY | `2` |
| MAX_AUDIO_DURATION | `300` |
| MAX_FILE_SIZE | `25000000` |

5. [ ] Click **Save**

---

## Frontend Deployment

- [ ] Navigate to frontend folder
```bash
cd frontend
```

- [ ] Deploy frontend
```bash
vercel
```

Follow prompts:
- Link to GitHub? → **yes**
- Existing project? → **no**
- Project name? → `pain-to-pixel`
- Directory? → Keep default
- Framework? → **Vite**
- Build command? → Leave blank
- Output directory? → Leave blank

- [ ] **SAVE FRONTEND URL** (e.g., https://pain-to-pixel.vercel.app)

---

## Frontend Environment Variables

1. [ ] Go to https://vercel.com/dashboard
2. [ ] Select `pain-to-pixel` project
3. [ ] Go to **Settings** → **Environment Variables**
4. [ ] Add these variables:

| Key | Value |
|-----|-------|
| VITE_API_URL | `https://pain-to-pixel-backend.vercel.app` |
| VITE_APP_NAME | `Pain-to-Pixel` |
| VITE_ENVIRONMENT | `production` |
| VITE_ENABLE_PDF_EXPORT | `false` |
| VITE_ENABLE_HISTORY | `false` |
| VITE_ENABLE_ANALYTICS | `false` |

5. [ ] Click **Save**

---

## Final Steps

### Update Backend CORS

- [ ] Go to `pain-to-pixel-backend` on Vercel
- [ ] **Settings** → **Environment Variables**
- [ ] Update `FRONTEND_URL` to your frontend URL
- [ ] Save
- [ ] Redeploy backend:
```bash
cd backend && vercel --prod
```

### Redeploy Frontend

- [ ] Frontend needs rebuild with new env vars:
```bash
cd frontend && vercel --prod
```

---

## Post-Deployment Testing

### Test Backend

- [ ] Visit: https://pain-to-pixel-backend.vercel.app/health
  - Expected: `{"status":"ok"}`

- [ ] Visit: https://pain-to-pixel-backend.vercel.app/docs
  - Expected: Swagger UI with API documentation

### Test Frontend

- [ ] Visit: https://pain-to-pixel.vercel.app
  - Expected: App loads without errors

- [ ] Test Recording Flow:
  - [ ] Click microphone button
  - [ ] Allow microphone access
  - [ ] Speak pain description (30 seconds)
  - [ ] Stop recording
  - [ ] Wait for processing
  - [ ] See results displayed

### Check for Errors

- [ ] Open browser console (F12)
  - [ ] No CORS errors
  - [ ] No 404 errors
  - [ ] No API errors

- [ ] Check Vercel logs:
  - [ ] Frontend: https://vercel.com/YOUR_USERNAME/pain-to-pixel → Deployments
  - [ ] Backend: https://vercel.com/YOUR_USERNAME/pain-to-pixel-backend → Deployments

---

## Enable Auto-Deployment

- [ ] Frontend project on Vercel
  - [ ] **Settings** → **Git**
  - [ ] **Deploy on Push** → Toggle ON

- [ ] Backend project on Vercel
  - [ ] **Settings** → **Git**
  - [ ] **Deploy on Push** → Toggle ON

Now every push to GitHub auto-deploys! ✅

---

## Monitoring

- [ ] Set up error tracking (optional):
  - Add Sentry: https://sentry.io

- [ ] Monitor performance:
  - Vercel Analytics: https://vercel.com/docs/analytics

- [ ] Check logs regularly:
  - Frontend logs: Vercel dashboard
  - Backend logs: Vercel dashboard

---

## Troubleshooting

### If Frontend Shows "Cannot reach API"

- [ ] Check backend URL in frontend env variables
- [ ] Verify backend is deployed and running
- [ ] Check CORS settings in backend
- [ ] Redeploy both (might be timing issue)

### If Backend Shows 404

- [ ] Check API endpoint path
- [ ] Verify main.py has routes defined
- [ ] Check logs in Vercel dashboard

### If Changes Don't Apply

- [ ] Environment variables need manual redeploy:
```bash
vercel --prod
```

- [ ] Or wait for next push to GitHub

---

## Post-Deployment Next Steps

1. [ ] Monitor first 24 hours for errors
2. [ ] Test with real users
3. [ ] Integrate real Vertex AI APIs
4. [ ] Add database for persistent storage
5. [ ] Set up custom domain (optional)
6. [ ] Add authentication
7. [ ] Scale infrastructure if needed

---

## Quick Reference URLs

| Service | URL |
|---------|-----|
| Frontend | https://pain-to-pixel.vercel.app |
| Backend | https://pain-to-pixel-backend.vercel.app |
| Backend API Docs | https://pain-to-pixel-backend.vercel.app/docs |
| Vercel Dashboard | https://vercel.com/dashboard |
| GitHub Repo | https://github.com/YOUR_USERNAME/pain-to-pixel |

---

## Support

- **Stuck?** Check VERCEL_DEPLOYMENT.md for detailed guide
- **Want to rollback?** Vercel keeps deployment history
- **Need custom domain?** Follow Vercel docs for DNS setup

---

**Status: Ready to Deploy! 🚀**

Follow the steps above in order, and your MVP will be live in production!
