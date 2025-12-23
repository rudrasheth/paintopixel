# ⚡ Vercel Deployment - Quick Reference

## 🎯 Commands Cheat Sheet

### Pre-Deployment
```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Setup Git
cd "c:\Users\HP\Downloads\pain to pixel"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/pain-to-pixel.git
git push -u origin main
```

### Deploy Backend
```bash
cd backend
vercel                    # First deployment
vercel --prod            # Subsequent deployments
```

### Deploy Frontend
```bash
cd frontend
vercel                    # First deployment
vercel --prod            # Subsequent deployments
```

### After Environment Variables Added
```bash
cd backend && vercel --prod
cd frontend && vercel --prod
```

---

## 📋 3-Step Quick Deployment

### Step 1: GitHub
```bash
cd "c:\Users\HP\Downloads\pain to pixel"
git init
git add .
git commit -m "Initial"
git remote add origin https://github.com/YOUR_USERNAME/pain-to-pixel.git
git push -u origin main
```

### Step 2: Deploy Backend
```bash
npm install -g vercel
cd backend
vercel
# When prompted:
# - Link to GitHub? → yes
# - New project? → yes
# - Name? → pain-to-pixel-backend
# - Framework? → Other
# SAVE THE URL! (e.g., https://pain-to-pixel-backend.vercel.app)
```

### Step 3: Deploy Frontend
```bash
cd frontend
vercel
# When prompted:
# - Link to GitHub? → yes
# - New project? → yes
# - Name? → pain-to-pixel
# - Framework? → Vite
# SAVE THE URL! (e.g., https://pain-to-pixel.vercel.app)
```

---

## 🔧 Environment Variables Setup

### Backend (On Vercel Dashboard)
1. Go to: https://vercel.com/dashboard
2. Select: `pain-to-pixel-backend`
3. Settings → Environment Variables
4. Add:
   ```
   FRONTEND_URL = https://pain-to-pixel.vercel.app
   ENVIRONMENT = production
   ```
5. Save and redeploy: `cd backend && vercel --prod`

### Frontend (On Vercel Dashboard)
1. Select: `pain-to-pixel`
2. Settings → Environment Variables
3. Add:
   ```
   VITE_API_URL = https://pain-to-pixel-backend.vercel.app
   VITE_ENVIRONMENT = production
   ```
4. Save and redeploy: `cd frontend && vercel --prod`

---

## ✅ Testing After Deployment

```bash
# Test Backend
curl https://pain-to-pixel-backend.vercel.app/health
# Expected: {"status":"ok"}

# Test Frontend
# Open in browser: https://pain-to-pixel.vercel.app
# Try recording and processing
```

---

## 📁 New Files Added

**Backend:**
- `backend/vercel.json` - Deployment config
- `backend/.vercelignore` - Files to ignore
- `backend/.env.production` - Production env vars

**Frontend:**
- `frontend/vercel.json` - Deployment config
- `frontend/.vercelignore` - Files to ignore
- `frontend/.env.production` - Production env vars

**Documentation:**
- `VERCEL_DEPLOYMENT.md` - Full guide
- `DEPLOYMENT_CHECKLIST.md` - Step-by-step checklist
- `DEPLOYMENT_SUMMARY.md` - Detailed summary
- `VERCEL_QUICK_REFERENCE.md` - This file

---

## 🔄 Updating Production

### Option 1: Push to GitHub (Automatic)
```bash
# Make changes
# ... edit files ...

# Push to GitHub (auto-deploys)
git add .
git commit -m "Update feature"
git push origin main
```

### Option 2: Manual Redeploy
```bash
cd backend && vercel --prod
cd frontend && vercel --prod
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| CORS Error | Check backend FRONTEND_URL env var |
| API 404 | Check frontend VITE_API_URL env var |
| Changes not applied | Run `vercel --prod` to redeploy |
| Build fails | Check `npm run build` locally first |
| Env vars not working | Redeploy after saving: `vercel --prod` |

---

## 📊 URLs to Remember

| Service | URL |
|---------|-----|
| **Frontend** | https://pain-to-pixel.vercel.app |
| **Backend** | https://pain-to-pixel-backend.vercel.app |
| **Backend Docs** | https://pain-to-pixel-backend.vercel.app/docs |
| **Vercel Dashboard** | https://vercel.com/dashboard |

---

## 🚀 What's Deployed

✅ **Frontend** - React + Vite SPA
- Audio recording UI
- Results display
- Responsive design
- Global CDN

✅ **Backend** - FastAPI Serverless
- Audio processing endpoint
- Mock 2-second delay
- Pydantic validation
- Auto-generated API docs

✅ **Features**
- Record pain description
- Send to backend
- Get clinical analysis
- Display results

---

## ⏱️ Timeline

| Step | Time | What |
|------|------|------|
| Setup Git | 5 min | Initialize & push to GitHub |
| Deploy Backend | 2 min | `cd backend && vercel` |
| Deploy Frontend | 2 min | `cd frontend && vercel` |
| Setup Env Vars | 5 min | Add to Vercel dashboard |
| Redeploy | 2 min | `vercel --prod` on both |
| Test | 2 min | Try recording in browser |
| **TOTAL** | **~20 min** | **Live!** |

---

## 💡 Pro Tips

1. **Test locally first** before deploying
```bash
cd backend && python main.py  # Terminal 1
cd frontend && npm run dev     # Terminal 2
```

2. **Check Vercel logs** if something breaks
```bash
vercel logs
```

3. **Enable auto-deploy** on Vercel dashboard
   - Settings → Git → Deploy on Push → ON

4. **Use environment variables** for configuration
   - Never hardcode URLs or secrets

5. **Monitor performance** after deployment
   - Vercel Dashboard → Analytics

---

## 📞 Getting Help

**Deployment stuck?** → Check DEPLOYMENT_CHECKLIST.md
**Want details?** → Read VERCEL_DEPLOYMENT.md
**Understanding architecture?** → See DEPLOYMENT_SUMMARY.md
**Code questions?** → Check DEVELOPER_GUIDE.md

---

**Status: ✅ Ready to Deploy**

Pick a step above and start deploying! 🚀
