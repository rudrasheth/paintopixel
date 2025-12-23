# Pain-to-Pixel MVP - Architecture & Design Document

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER (Doctor/Clinic)                          │
└────────────────────────┬────────────────────────────────────────┘
                         │ Browser
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   FRONTEND (React + Vite)                        │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ App.jsx - State Management & Routing                     │   │
│  │  • isRecording, isProcessing, analysisData              │   │
│  │  • Audio blob handling                                  │   │
│  │  • Error state                                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                    ▲              ▲                              │
│                    │              │                              │
│        ┌───────────┴─┐    ┌──────┴──────────┐                   │
│        │             │    │                 │                   │
│    AudioRecorder    ReportView          Header                 │
│    • Mic button     • Visual card       • Logo                 │
│    • Recording UI   • Analysis card     • Title                │
│    • Timer         • Export buttons                            │
│    • Pulsing ring  • Disclaimer                                │
│                                                                   │
│  Styling: Tailwind CSS + Framer Motion Animations              │
│  Icons: Lucide React                                            │
│  Colors: Swiss design system (#F9FAFB, #FFFFFF, #2563EB)       │
└─────────────────────┬───────────────────────────────────────────┘
                      │ HTTP/REST
                      │ POST /api/process-pain
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│              BACKEND (FastAPI + Python)                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ FastAPI Application                                       │  │
│  │                                                            │  │
│  │ ┌──────────────────────────────────────────────────────┐ │  │
│  │ │ CORSMiddleware                                       │ │  │
│  │ │  • Allows http://localhost:5173               │ │  │
│  │ │  • Production domain on deploy               │ │  │
│  │ └──────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │ ┌──────────────────────────────────────────────────────┐ │  │
│  │ │ POST /api/process-pain                               │ │  │
│  │ │                                                        │ │  │
│  │ │ Request: UploadFile (audio/webm)                    │ │  │
│  │ │                                                        │ │  │
│  │ │ Processing Steps:                                   │ │  │
│  │ │ 1. Speech-to-Text (TODO: Google Speech API)        │ │  │
│  │ │    └─> Transcribe audio to text                    │ │  │
│  │ │                                                        │ │  │
│  │ │ 2. Medical Analysis (TODO: Vertex AI Gemini)       │ │  │
│  │ │    └─> Analyze pain description                    │ │  │
│  │ │    └─> Generate clinical diagnosis                 │ │  │
│  │ │                                                        │ │  │
│  │ │ 3. Visualization (TODO: Vertex AI Imagen)          │ │  │
│  │ │    └─> Generate 3D anatomical image                │ │  │
│  │ │                                                        │ │  │
│  │ │ Response: AnalysisResponse (transcript, image_url, │ │  │
│  │ │                              diagnosis)            │ │  │
│  │ └──────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │ ┌──────────────────────────────────────────────────────┐ │  │
│  │ │ GET /health                                          │ │  │
│  │ │ Response: {"status": "ok"}                          │ │  │
│  │ └──────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │ ┌──────────────────────────────────────────────────────┐ │  │
│  │ │ Data Models (Pydantic)                              │ │  │
│  │ │                                                        │ │  │
│  │ │ class AnalysisResponse(BaseModel):                 │ │  │
│  │ │   transcript: str  # Transcribed pain description  │ │  │
│  │ │   image_url: str   # URL of generated image        │ │  │
│  │ │   diagnosis: str   # Clinical assessment           │ │  │
│  │ └──────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │ Uvicorn Server: http://0.0.0.0:8000                     │  │
│  │ Auto-reload: True (development)                         │  │
│  │ Documentation: http://localhost:8000/docs              │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                   │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      │ (Future Integration)
                      ▼
        ┌─────────────────────────────────┐
        │  Google Cloud Vertex AI           │
        │                                   │
        │  • Speech-to-Text API            │
        │  • Gemini Pro (Language Model)    │
        │  • Imagen (Image Generation)     │
        │                                   │
        │  Environment Setup:               │
        │  - Google Cloud Project ID        │
        │  - Service Account Key (JSON)     │
        │  - API Quotas configured          │
        └─────────────────────────────────┘
```

---

## 🔄 User Flow

```
START
  │
  ├─> User opens app at localhost:5173
  │   ├─> Renders: Header + AudioRecorder component
  │   └─> State: analysisData = null, isProcessing = false
  │
  ├─> User clicks microphone button
  │   ├─> Browser requests microphone permission
  │   ├─> MediaRecorder API initializes
  │   ├─> Button turns red, pulsing ring appears
  │   └─> State: isRecording = true
  │
  ├─> User speaks pain description (e.g., 30 seconds)
  │   └─> Audio chunks buffered in memory
  │
  ├─> User clicks button again to stop
  │   ├─> MediaRecorder stops
  │   ├─> Audio Blob created
  │   ├─> FormData prepared with audio file
  │   └─> State: isRecording = false
  │
  ├─> Frontend sends POST /api/process-pain
  │   ├─> Endpoint: http://localhost:8000/api/process-pain
  │   ├─> Body: multipart/form-data with audio blob
  │   └─> State: isProcessing = true
  │
  ├─> App shows processing spinner
  │   └─> "Analyzing your pain description..."
  │
  ├─> Backend processes (currently 2-second mock delay)
  │   ├─> TODO: Speech-to-Text transcription
  │   ├─> TODO: Gemini analysis for diagnosis
  │   ├─> TODO: Imagen generation for visualization
  │   └─> Returns: { transcript, image_url, diagnosis }
  │
  ├─> Frontend receives response
  │   ├─> Updates state: analysisData = response
  │   ├─> State: isProcessing = false
  │   └─> Renders ReportView component
  │
  ├─> User sees report
  │   ├─> LEFT: AI-generated anatomical image
  │   ├─> RIGHT: Clinical analysis
  │   │   ├─> Diagnosis assessment
  │   │   ├─> Patient transcript
  │   │   ├─> Copy button (copies to clipboard)
  │   │   └─> Export button (ready for PDF implementation)
  │   └─> Medical disclaimer at bottom
  │
  ├─> User can:
  │   ├─> Click "Copy" to copy report to clipboard
  │   ├─> Click "Export" to download PDF (future)
  │   └─> Click "New Analysis" to reset and start over
  │
  └─> LOOP back to step 2 for new analysis
```

---

## 🎨 Design System Implementation

### Color Palette
```css
Primary Background:    #F9FAFB (Gray-50)
Card Background:       #FFFFFF (White)
Text Heading:          #111827 (Gray-900)
Text Body:             #4B5563 (Gray-600)
Border Color:          #E5E7EB (Gray-200)
Primary Action:        #2563EB (Blue-600)
Danger/Recording:      #EF4444 (Red-500)
```

### Typography
```
Font Family: Inter (Google Fonts)
            - 400: Regular
            - 500: Medium (labels, metadata)
            - 600: Semibold (headings)
            - 700: Bold (emphasis)
            - 900: Black (page titles)
```

### Components & Spacing
```
Buttons:
  - Size: 44px minimum (accessibility)
  - Padding: 0.5rem 1rem (body), 2rem (large)
  - Border Radius: 0.5rem (cards), 9999px (pill buttons)
  - Transitions: 150ms ease

Cards:
  - Padding: 1.5rem
  - Border Radius: 0.5rem
  - Border: 1px solid #E5E7EB
  - Box-shadow: 0 1px 2px rgba(0,0,0,0.05)
  - Background: #FFFFFF

Spacing Scale:
  - xs: 0.25rem (2px)
  - sm: 0.5rem (4px)
  - md: 1rem (8px)
  - lg: 1.5rem (12px)
  - xl: 2rem (16px)
```

---

## 🔌 Component Hierarchy

```
App.jsx (Root)
├── Header
│   ├── Logo (P2P)
│   └── Title
│
├── Main Content (Conditional Rendering)
│   │
│   ├─ IF !analysisData && !isProcessing
│   │  └─ AudioRecorder
│   │     ├── Circular Mic Button
│   │     ├── Status Text
│   │     ├── Timer (during recording)
│   │     └── Info Cards Grid
│   │
│   ├─ IF isProcessing
│   │  └─ Processing Loader
│   │     ├── Spinning Icon
│   │     └── Status Messages
│   │
│   └─ IF analysisData && !isProcessing
│      └─ ReportView
│         ├── Back Button
│         ├── Grid (2 col on desktop, 1 on mobile)
│         │   ├── Visual Card
│         │   │   ├── Heading
│         │   │   ├── Image
│         │   │   └── Caption
│         │   │
│         │   └── Clinical Analysis Card
│         │       ├── Heading
│         │       ├── Assessment Section
│         │       ├── Transcript Section
│         │       └── Action Buttons
│         │           ├── Copy Button
│         │           └── Export Button
│         │
│         └── Disclaimer Card
│
└── Footer
    └── Medical Disclaimer Text
```

---

## 🚀 State Management Flow

```
App.jsx State:
├── isRecording: boolean
│   └─ Updated by: AudioRecorder.jsx
│      - true: when user clicks start
│      - false: when user clicks stop
│
├── isProcessing: boolean
│   └─ Updated by: App.jsx (handleRecordingComplete)
│      - true: when FormData sent to backend
│      - false: when response received or error occurs
│
├── analysisData: object | null
│   ├─ Structure: {
│   │    transcript: string,
│   │    image_url: string,
│   │    diagnosis: string
│   │  }
│   └─ Updated by: API response
│
└── error: string | null
    └─ Updated by: try/catch in handleRecordingComplete
       - Set on API error
       - Cleared on new recording start
```

---

## 📡 API Contract

### Request
```
Method: POST
URL: http://localhost:8000/api/process-pain
Content-Type: multipart/form-data

Body:
  Field Name: "audio"
  File Type: audio/webm (from MediaRecorder)
  Field Type: File (UploadFile in FastAPI)
```

### Response (Success - 200)
```json
{
  "transcript": "I have a sharp pain in my lower back...",
  "image_url": "https://...",
  "diagnosis": "Based on the patient's description..."
}
```

### Response (Error)
```
Status: 500
Body: {"detail": "Failed to process audio"}
```

---

## 🔒 Security Considerations

### Frontend
- ✅ Audio stored in memory only (not sent to other services)
- ✅ No sensitive data in localStorage
- ✅ HTTPS recommended for production
- ⚠️ TODO: Add rate limiting on frontend

### Backend
- ✅ CORS restricted to localhost:5173 (dev)
- ✅ Update for production domain before deploy
- ✅ Input validation via Pydantic
- ⚠️ TODO: Add authentication (JWT/API keys)
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Encrypt sensitive data in transit

### Google Cloud Integration (Future)
- 🔐 Use service account with minimal scopes
- 🔐 Store credentials in environment variables
- 🔐 Enable API audit logging
- 🔐 Set up budget alerts

---

## ⚡ Performance Optimization

### Frontend
- Vite for fast builds (~200ms)
- Code splitting via React.lazy (for future components)
- Image optimization needed for large DICOM files
- Lazy load Lucide icons (already optimized)

### Backend
- Async/await for non-blocking I/O
- Connection pooling for Google Cloud APIs
- Caching for repeated diagnoses (future)
- Queue system for long-running AI tasks (future)

### Monitoring
- TODO: Add Sentry for error tracking
- TODO: Add Google Cloud Logging
- TODO: Dashboard for API performance metrics

---

## 🧪 Testing Strategy

### Frontend Tests (Jest + React Testing Library)
```javascript
// Example test structure
describe('AudioRecorder', () => {
  test('button changes color when recording', () => {...})
  test('timer increments during recording', () => {...})
  test('sends blob on stop', () => {...})
})
```

### Backend Tests (pytest)
```python
# Example test structure
def test_process_pain_endpoint():
    # Create mock audio file
    # Call endpoint
    # Assert response structure
    pass
```

### E2E Tests (Playwright/Cypress)
```
Record audio → Send to API → Verify report displayed
```

---

## 📋 Deployment Checklist

- [ ] Replace mock functions with Vertex AI calls
- [ ] Set up Google Cloud authentication
- [ ] Add environment variables (.env)
- [ ] Update CORS for production domain
- [ ] Configure error logging (Sentry)
- [ ] Add rate limiting
- [ ] Add API authentication
- [ ] Build and test in production mode
- [ ] Deploy backend (Cloud Run)
- [ ] Deploy frontend (Vercel/Netlify)
- [ ] Set up monitoring & alerts
- [ ] Add SSL certificate
- [ ] Test full flow in production

---

## 🚀 Future Enhancements

### Phase 2
- Session history & past reports
- PDF export with watermarks
- Multi-language support
- Patient profile management

### Phase 3
- 3D interactive visualization (Three.js)
- Specialist routing based on diagnosis
- Telemedicine integration
- Insurance claim integration

### Phase 4
- Mobile native app (React Native)
- Offline functionality
- Federated learning for privacy
- Blockchain verification of reports
