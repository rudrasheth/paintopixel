# Pain-to-Pixel MVP

A hackathon project leveraging GenAI to transform patient pain descriptions into 3D anatomical visualizations for improved medical diagnosis.

## 🎯 Project Overview

**Problem:** Patients struggle to articulate pain precisely, leading to diagnostic delays.

**Solution:** An AI-powered web app that:
1. Captures patient pain descriptions via voice
2. Uses Google Vertex AI Gemini for medical analysis
3. Generates 3D anatomical visualizations via Google Vertex AI Imagen
4. Provides clinicians with structured diagnostic insights

## 🏗️ Architecture

```
pain-to-pixel/
├── backend/          # FastAPI application
│   ├── main.py      # API endpoints & business logic
│   ├── requirements.txt
│   └── README.md
├── frontend/        # React + Vite application
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── components/
│   │       ├── AudioRecorder.jsx
│   │       └── ReportView.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn
- Microphone access (for audio recording)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the development server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

**API Docs:** Visit `http://localhost:8000/docs` for interactive Swagger documentation.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📋 Current Features

### ✅ Implemented
- Clean, clinical UI following Swiss design principles
- Audio recording with visual feedback
- FormData submission to backend
- Processing state management
- Responsive 2-column report layout
- Copy & export functionality (UI ready)
- Medical disclaimer
- Graceful error handling

### 🔄 TODO: Google Vertex AI Integration

The backend has placeholder comments indicating where to integrate:

#### 1. **Speech-to-Text** (in `process_pain` endpoint)
```python
# Step 1: Transcribe audio using Google Cloud Speech-to-Text
from google.cloud import speech_v1
client = speech_v1.SpeechClient()
# Implementation here
```

#### 2. **Gemini Medical Analysis**
```python
# Step 2: Analyze transcript with Vertex AI Gemini
from vertexai.preview.generative_models import GenerativeModel
model = GenerativeModel("gemini-pro")
# Implementation here
```

#### 3. **Imagen 3D Visualization**
```python
# Step 3: Generate 3D anatomy with Vertex AI Imagen
from google.cloud import aiplatform
# Implementation here
```

## 🎨 Design System

### Colors
- **Background:** `#F9FAFB` (Gray-50)
- **Cards:** `#FFFFFF` (White)
- **Text (Headings):** `#111827` (Gray-900)
- **Text (Body):** `#4B5563` (Gray-600)
- **Borders:** `#E5E7EB` (Gray-200)
- **Primary Action:** `#2563EB` (Blue-600)

### Typography
- **Font:** Inter (Google Fonts)
- **Headings:** Dark charcoal, semibold (600-700 weight)
- **Body:** Slate gray, regular weight

### Interactions
- Subtle entrance animations (Framer Motion)
- Smooth button transitions
- Pulsing red ring during recording
- No heavy shadows or gradients

## 🔌 API Endpoints

### `POST /api/process-pain`
Processes pain description audio and returns analysis.

**Request:**
```
Content-Type: multipart/form-data
Body: {
  "audio": <binary audio file>
}
```

**Response (200 OK):**
```json
{
  "transcript": "I have a sharp pain in my lower back...",
  "image_url": "https://...",
  "diagnosis": "Based on the patient's description..."
}
```

### `GET /health`
Health check endpoint.

## 🛠️ Tech Stack

### Backend
- **Framework:** FastAPI
- **Server:** Uvicorn
- **Validation:** Pydantic
- **Future AI:** Google Vertex AI (Gemini, Imagen, Speech-to-Text)

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animation:** Framer Motion
- **API Client:** Fetch API

## 🔐 CORS Configuration

Backend allows requests from `http://localhost:5173` during development.

For production, update `CORSMiddleware` in `backend/main.py`:
```python
allow_origins=["your-production-domain.com"],
```

## 📝 Next Steps

1. **Set up Google Cloud project** and enable:
   - Vertex AI API
   - Speech-to-Text API
   - Vision API (for Imagen)

2. **Implement AI integrations** in backend:
   - Replace mock functions with actual Vertex AI calls
   - Add error handling for API failures
   - Implement logging

3. **Enhance frontend:**
   - Add loading skeleton in ReportView
   - Implement actual PDF export
   - Add session history/past reports
   - Mobile optimization

4. **Testing:**
   - Unit tests for FastAPI endpoints
   - Integration tests for AI pipeline
   - E2E tests for frontend flow

5. **Deployment:**
   - Backend: Google Cloud Run or AWS Lambda
   - Frontend: Vercel or Netlify
   - Database: Firebase or PostgreSQL for storing reports

## 📄 License

MIT License - Use freely for hackathon submission

## ⚖️ Medical Disclaimer

This tool is for **informational purposes only** and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals.

---

**Built with ❤️ for the hackathon**
