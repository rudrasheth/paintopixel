# Pain-to-Pixel - Developer Guide

## 🛠️ Common Development Tasks

### Adding a New Component

1. Create file in `frontend/src/components/YourComponent.jsx`
2. Follow the existing pattern:
```jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { IconName } from "lucide-react";

const YourComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="..."
    >
      {/* Your JSX */}
    </motion.div>
  );
};

export default YourComponent;
```

3. Import in `src/App.jsx` and use

---

### Modifying Colors

Edit `frontend/tailwind.config.js` in the `colors` section:
```javascript
colors: {
  gray: {
    50: "#YOUR_COLOR",
    // ...
  },
}
```

Then use in components with Tailwind classes:
- `bg-gray-50` - Background
- `text-gray-900` - Text color
- `border-gray-200` - Border color

---

### Adding Framer Motion Animations

Import and wrap components:
```jsx
import { motion } from "framer-motion";

// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>

// Slide up
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>

// Scale on hover
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

See full docs: https://www.framer.com/motion/

---

### Using Lucide React Icons

Available icons: https://lucide.dev/

```jsx
import { Mic, Square, Copy, Download, ArrowLeft } from "lucide-react";

// Use anywhere
<Mic size={24} className="text-blue-600" />
```

---

### Backend: Adding a New Endpoint

1. Add to `backend/main.py`:
```python
@app.post("/api/new-endpoint")
async def new_endpoint(data: YourModel):
    """
    Endpoint description
    """
    try:
        # Your logic here
        return {"result": "value"}
    except Exception as e:
        return {"error": str(e)}
```

2. Test at `http://localhost:8000/docs`

---

### Frontend: Making API Calls

Use the existing pattern in `src/App.jsx`:
```javascript
try {
  const response = await fetch(
    "http://localhost:8000/api/endpoint",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const result = await response.json();
  setData(result);
} catch (error) {
  console.error("Error:", error);
  setError(error.message);
}
```

---

### Styling Guidelines

**Never use:**
- Heavy drop shadows (use `shadow-sm` only)
- Gradients
- Neon colors
- Dark mode backgrounds

**Always use:**
- Gray-50 (#F9FAFB) for backgrounds
- White (#FFFFFF) for cards
- Gray-200 (#E5E7EB) for borders
- Text-gray-900 for headings
- Text-gray-600 for body text

**Example card:**
```jsx
<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
  <h2 className="text-lg font-semibold text-gray-900">Title</h2>
  <p className="mt-2 text-sm text-gray-600">Content</p>
</div>
```

---

### Testing Component State

Use React DevTools browser extension:
1. Install "React Developer Tools" extension
2. Open DevTools (F12)
3. Go to Components tab
4. Find your component
5. See props and state in real-time

---

### Debugging API Issues

1. **Check backend is running:**
```bash
curl http://localhost:8000/health
# Should return: {"status":"ok"}
```

2. **Check CORS is configured:**
- Backend should have `allow_origins=["http://localhost:5173"]`
- Check browser console for CORS errors

3. **View API docs:**
- Open http://localhost:8000/docs
- Try endpoints directly

4. **Check network tab:**
- Open DevTools (F12)
- Go to Network tab
- Make API call
- See request/response

---

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
# Creates optimized files in dist/
```

**Backend:**
- No build needed
- Just deploy main.py and requirements.txt

---

### Deploying Frontend (Vercel)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd frontend
vercel
```

3. Update API URL in code:
```javascript
const API_URL = process.env.VITE_API_URL || "http://localhost:8000";
```

---

### Deploying Backend (Google Cloud Run)

1. Create app.yaml:
```yaml
runtime: python311
entrypoint: uvicorn main:app --host 0.0.0.0 --port $PORT
```

2. Deploy:
```bash
cd backend
gcloud run deploy pain-to-pixel --source .
```

---

### Adding Environment Variables

1. Create `.env` file in backend or frontend root
2. Add variables:
```
VARIABLE_NAME=value
```

3. Use in code:
```javascript
// Frontend (Vite)
const value = import.meta.env.VITE_VARIABLE_NAME;

// Backend (Python)
import os
value = os.getenv("VARIABLE_NAME")
```

---

### Connecting to Google Vertex AI

1. **Install SDK:**
```bash
pip install google-cloud-aiplatform
```

2. **Authenticate:**
```bash
gcloud auth application-default login
```

3. **Add to backend/main.py:**
```python
from google.cloud import aiplatform

# Initialize
aiplatform.init(project="your-project-id")

# Use Gemini
from vertexai.preview.generative_models import GenerativeModel
model = GenerativeModel("gemini-pro")
response = model.generate_content("Analyze this pain...")

# Use Imagen
from vertexai.preview.vision_models import ImageGenerationModel
model = ImageGenerationModel.from_pretrained("imagegeneration-006")
image = model.generate_images("3D medical illustration of...")
```

---

### Database Integration (Future)

To add a database, install:
```bash
pip install sqlalchemy psycopg2-binary  # PostgreSQL
# or
pip install pymongo  # MongoDB
```

Example with PostgreSQL:
```python
from sqlalchemy import create_engine
engine = create_engine("postgresql://user:password@localhost/dbname")

# Create models, add migrations with Alembic
```

---

### Rate Limiting

Add to backend:
```bash
pip install slowapi
```

```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@app.post("/api/process-pain")
@limiter.limit("10/minute")
async def process_pain(audio: UploadFile = File(...)):
    # ...
```

---

### Error Tracking (Sentry)

Frontend:
```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

Backend:
```bash
pip install sentry-sdk
```

```python
import sentry_sdk
sentry_sdk.init("your-sentry-dsn")
```

---

### Logging

Backend:
```python
import logging
logger = logging.getLogger(__name__)

logger.info("Process started")
logger.error("Error occurred", exc_info=True)
```

Frontend (minimal):
```javascript
console.log("Info:", message);
console.error("Error:", error);
```

---

### Git Workflow

```bash
# Clone
git clone <repo-url>

# Create feature branch
git checkout -b feature/feature-name

# Make changes
git add .
git commit -m "feat: add feature description"

# Push
git push origin feature/feature-name

# Create Pull Request
```

---

### Common Errors & Solutions

| Error | Solution |
|-------|----------|
| "CORS error" | Update backend `allow_origins` |
| "Cannot connect to localhost:8000" | Backend not running |
| "Module not found" | Run `npm install` or `pip install -r requirements.txt` |
| "Port already in use" | Kill process or change port in config |
| "Microphone not working" | Check browser permissions in settings |

---

### Performance Tips

1. **Frontend:**
   - Use `React.memo()` for components that don't change
   - Lazy load components: `const Comp = React.lazy(() => import('./Comp'))`
   - Use `useCallback` for event handlers
   - Minimize re-renders with proper state structure

2. **Backend:**
   - Use async/await for I/O operations
   - Cache API responses when possible
   - Use pagination for large datasets
   - Add indexes to database queries

3. **Network:**
   - Compress images before sending
   - Use gzip compression
   - Implement request debouncing
   - Cache responses with HTTP headers

---

### Code Quality

Install linter:
```bash
cd frontend
npm install --save-dev eslint
npx eslint --init
npm run lint

cd backend
pip install flake8
flake8 main.py
```

---

### Documentation

When adding features, update:
1. `README.md` - High-level overview
2. Code comments - For complex logic
3. This guide - For new development patterns
4. Docstrings - For functions/endpoints

Example endpoint docstring:
```python
@app.post("/api/endpoint")
async def endpoint(data: Model):
    """
    Brief description.
    
    Args:
        data: Description of input
        
    Returns:
        Description of output
        
    Raises:
        ValueError: When validation fails
    """
```

---

### Resources

- **React**: https://react.dev
- **Tailwind**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion/
- **Lucide Icons**: https://lucide.dev
- **FastAPI**: https://fastapi.tiangolo.com
- **Vite**: https://vitejs.dev
- **Google Cloud**: https://cloud.google.com/docs

---

### Quick Reference

**Start development:**
```bash
# Terminal 1
cd backend && python main.py

# Terminal 2
cd frontend && npm run dev
```

**Check docs:**
- Backend API: http://localhost:8000/docs
- Frontend component: search component name in src/

**Commit changes:**
```bash
git add .
git commit -m "feat: description"
git push origin branch-name
```

---

**Happy coding! 🚀**
