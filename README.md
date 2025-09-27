# AI Marketing ROI Dashboard

An MVP project built in **2 days** to showcase how AI can enhance social media marketing for real estate.  
The system generates captions + hashtags, estimates ROI, and suggests the best date for the next post — all powered by **Google Gemini AI**.  

**Live Demo:** [https://ai.outworks.ir](https://ai.outworks.ir)

---

## Features
- AI Caption & Hashtag Generator — Create engaging captions in English, Spanish, or Farsi for Instagram, Facebook, and LinkedIn.  
- AI-based ROI Estimation — Get ROI Score (0–100), estimated Reach, CTR, and Lead Potential.  
- AI-powered Next Post Suggestion — Use the calendar to pick a date and get smart posting ideas.  
- MVP in 2 Days — Demonstrates rapid prototyping with solid architecture.

---

## Tech Stack
### Frontend
- React 18 + Vite
- TailwindCSS
- Compound Component Pattern (Card, Form, etc.)
- Context + Custom Hooks
- Utilities (formatNumber, etc.)
- PropTypes for type safety
- react-hot-toast for UX feedback
- react-calendar

### Backend
- Laravel 10
- API-first design
- Service Layer (AIService) for Gemini API
- FormRequest Validation
- Thin Controllers (SRP)
- Unified API Response Trait
- AI-driven ROI scoring

---

## Project Structure

### Frontend
```
src/
 ├── components/       # UI Components (Form, CaptionsCard, ROICard, CalendarCard)
 ├── hooks/            # Custom hooks (useAI.js)
 ├── services/         # API calls (apiAI.js)
 ├── ui/               # Compound UI components (Card, etc.)
 ├── utils/            # Helpers (formatNumber.js, etc.)
 └── pages/            # Dashboard.jsx
```

### Backend (Laravel)
```
app/
 ├── Http/
 │    ├── Controllers/Api/V1/AIController.php
 │    ├── Requests/
 │    │      ├── EstimateCaptionRequest.php
 │    │      ├── GenerateCaptionRequest.php
 │    │      ├── NextPostRequest.php
 │    └── Traits/ApiResponse.php
 ├── Services/
 │    └── AIService.php
```

---

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
cp .env.example .env
# add GEMINI_API_KEY, GEMINI_URL, GEMINI_MODEL
php artisan serve
```

---

## Environment Variables
```
GEMINI_API_KEY=your_api_key_here
GEMINI_URL=https://generativelanguage.googleapis.com/v1beta/models
GEMINI_MODEL=gemini-2.0-pro
```

---

## Deployment
- Frontend build (`npm run build`) → contents of `dist/` placed in `public_html/`
- Backend code → served from `/core`
- API endpoints exposed at:  
  - POST /api/generate-caption  
  - POST /api/estimate-roi  
  - GET  /api/next-post?date=YYYY-MM-DD

---

## Why This Project?
This MVP was built to demonstrate **how AI can transform real estate marketing**.  
Instead of traditional hiring tests, this project shows:
- Product thinking  
- System design & clean architecture  
- Full-stack delivery (from idea → demo)  

---

## License
MIT — feel free to use and adapt.
