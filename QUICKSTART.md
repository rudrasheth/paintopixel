# Quick Start Guide - Pain-to-Pixel MVP

## 🚀 Run in 5 Minutes

### Terminal 1: Start the Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
python main.py
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

✅ Backend is live at `http://localhost:8000`

---

### Terminal 2: Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

**Expected Output:**
```
Local:   http://localhost:5173/
```

✅ Frontend is live at `http://localhost:5173`

---

## 🧪 Test the Flow

1. **Open** http://localhost:5173 in your browser
2. **Click** the large circular microphone button
3. **Speak** something like: *"I have a sharp pain in my left shoulder when I lift my arm"*
4. **Click** the button again to stop recording
5. **Wait** 2 seconds (mock processing delay)
6. **See** the generated report with:
   - Transcribed text of what you said
   - Mock 3D anatomical image
   - AI-generated clinical assessment

---

## ✨ What You'll See

### Initial Screen
- Clean, minimal interface with "Pain-to-Pixel" header
- Large red circular recording button
- Helpful tips about describing pain
- Info cards with guidelines

### During Recording
- Button changes to red
- Pulsing ring effect around button
- Timer showing recording duration
- "Recording..." status text

### Processing
- Spinner animation
- "Analyzing your pain description..." message
- 2-second mock delay

### Report View
- Left: AI-generated anatomical image
- Right: Clinical analysis with:
  - Diagnosis assessment
  - Patient transcript
  - Copy & Export buttons
- Footer: Medical disclaimer
- Back button to start new analysis

---

## 🔧 Configuration

### Change Ports
**Backend** (backend/main.py):
```python
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)  # Change 8000 to 8001
```

**Frontend** (frontend/vite.config.js):
```javascript
server: {
    port: 3000,  // Change 5173 to 3000
    strictPort: true,
},
```

Also update backend CORS:
```python
allow_origins=["http://localhost:3000"],  # Match frontend port
```

### Adjust Processing Time
In `backend/main.py`, change the mock delay:
```python
await asyncio.sleep(2)  # Change 2 to any number of seconds
```

---

## 🐛 Troubleshooting

### "Connection refused" error
- ❌ Backend not running? Start it first (Terminal 1)
- ❌ Wrong port? Check backend is on 8000, frontend on 5173

### Microphone not working
- ✅ Check browser permissions (allow microphone)
- ✅ Test microphone works on your system first
- ✅ Try `https://localhost:5173` if on HTTPS

### `npm install` fails
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules
npm install
```

### Python venv issues
```bash
# Delete and recreate
rm -rf venv
python -m venv venv
# Then activate and install
```

---

## 📱 Browser Compatibility

- ✅ Chrome/Edge 90+
- ✅ Firefox 89+
- ✅ Safari 14+
- ⚠️ Mobile: Works but camera permissions needed

---

## 🎯 Key Files to Modify

### For Backend Changes
**File:** `backend/main.py`
- Lines 45-70: Mock data section (replace with Vertex AI calls)
- Line 15: CORS origins (add production domain)

### For Frontend Styling
**File:** `frontend/tailwind.config.js`
- Colors customization
- Font family settings
- Animation configs

### For UI Changes
- `src/App.jsx`: Main layout & header
- `src/components/AudioRecorder.jsx`: Recording button & mic
- `src/components/ReportView.jsx`: Report display

---

## 🚀 Next: Integrate Google Vertex AI

When ready to add real AI:

1. **Enable Google Cloud APIs:**
   ```bash
   gcloud services enable aiplatform.googleapis.com
   gcloud services enable speech.googleapis.com
   ```

2. **Add to `requirements.txt`:**
   ```
   google-cloud-aiplatform==1.40.0
   google-cloud-speech==2.22.0
   ```

3. **Replace mock functions** in `backend/main.py` with actual Vertex AI calls (see TODO comments)

---

## 📊 Performance Tips

- Frontend loads in ~200ms (Vite optimized)
- Mock processing: 2 seconds
- Real Vertex AI: ~5-15 seconds (depends on model)
- Image generation: ~10-30 seconds (Imagen model)

---

**Ready to build? Start with the Quick Start above! 🎉**
