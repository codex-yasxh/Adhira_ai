# ADHIRA AI

**Adaptive Digital Health & Intelligence Response Assistant** — a multi-client health companion combining a FastAPI + Gemini backend, a React web interface, and a Flutter Android application for context-aware health Q&A, medical report analysis, vitals tracking, medication/food conflict checks, reminders, and emergency SOS alerts.

Most personal health utilities split vitals logging, report reading, medication safety, and emergency escalation across separate tools. ADHIRA brings those workflows into one system where a user's stored health metrics and active medication list can be passed directly as context to the conversational assistant.

---

## Product Demonstration

- **Web Client Demo (Live FastAPI + Gemini 2.5 Flash):** [adhira-web-demo.mp4](./docs/assets/videos/adhira-web-demo.mp4)
- **Flutter Android Client Demo (Recorded Device Session):** [adhira-mobile-demo.mp4](./docs/assets/videos/adhira-mobile-demo.mp4)

### Web Application (`frontend/`)

| Conversational AI & Quick Prompts | Health Dashboard & Radar Stats |
| :---: | :---: |
| ![Adhira Web Chat](./docs/assets/screenshots/web-chat.png) | ![Adhira Web Dashboard](./docs/assets/screenshots/web-dashboard.png) |

| Medications & Food Conflict Checker | Reminders & Emergency SOS |
| :---: | :---: |
| ![Adhira Web Food Conflicts](./docs/assets/screenshots/web-medicines-conflicts.png) | ![Adhira Web Reminders](./docs/assets/screenshots/web-reminders.png) |

### Flutter Android Application (`mobile_flutter/`)

| Health Dashboard (10 Vitals) | AI Chat & PDF Report Analysis | Food-Medication Conflicts | Emergency SOS |
| :---: | :---: | :---: | :---: |
| ![Adhira Mobile Dashboard](./docs/assets/screenshots/mobile-dashboard.png) | ![Adhira Mobile Chat PDF](./docs/assets/screenshots/mobile-chat-pdf.png) | ![Adhira Mobile Food Conflicts](./docs/assets/screenshots/mobile-food-conflicts.png) | ![Adhira Mobile SOS](./docs/assets/screenshots/mobile-sos.png) |

---

## Core Features

- **Context-Aware Health Assistant (`POST /health/assistant`):** Prompts `gemini-2.5-flash` with a concise, safety-bounded persona (`ADHIRA_PROMPT` in [backend/main.py](./backend/main.py)), the last 5 conversation turns, active `medicine_names`, and the user's latest Supabase `health_metrics` row when `user_id` is supplied.
- **Medical Document & Lab Report Analysis (`POST /health/analyze-document`):** Accepts PDFs and images up to 10 MB (`application/pdf`, JPEG, PNG, WebP, HEIC/HEIF). Text-based PDFs are parsed locally with PyMuPDF (`fitz`, capped at 12,000 characters); images are passed directly to Gemini Vision via `PIL.Image`.
- **Health Metrics Tracking (`GET /health/metrics`, `POST /health/update`):** Tracks 10 metrics (`blood_pressure`, `blood_sugar`, `heart_rate`, `sleep_hours`, `steps`, `body_temp`, `spo2`, `resp_rate`, `weight`, `bmi`) in Supabase (`health_metrics` table, upserted by `user_id`) on mobile, and stores local dashboard metrics with a Recharts radar visualization on web.
- **Food–Medication Conflict Detection (`POST /food/conflicts`, `GET /food/conflicts/history`):** Evaluates interactions between tracked medications (e.g., Paracetamol, Ibuprofen/Aspirin, Amoxicillin/Azithromycin, Metformin/Glucophage) and 9 food categories (Citrus, Caffeine, Dairy, Alcohol, Leafy Greens, High Fat, High Sugar, Spicy, High Sodium). On the backend, conflict evaluation runs immediately in memory while Supabase history persistence is offloaded to a background executor thread.
- **Voice Interaction:**
  - **Web:** Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) for speech-to-text, with StreamElements TTS and `window.speechSynthesis` fallback in [frontend/src/utils/tts.js](./frontend/src/utils/tts.js).
  - **Android:** `speech_to_text`, `flutter_tts`, and a dedicated [VoiceAssistantPage](./mobile_flutter/lib/pages/voice_assistant_page.dart) mode.
- **Emergency SOS Alerts:**
  - **Android (`mobile_flutter/`):** Fetches current GPS coordinates via `geolocator`, dispatches alerts via native Android SMS ([android_sms_sender.dart](./mobile_flutter/lib/services/android_sms_sender.dart)) with an SMS-intent fallback ([sms_intent_fallback_sender.dart](./mobile_flutter/lib/services/sos_sender.dart)), and logs `sos_events` in Supabase.
  - **Backend (`POST /sos/alert`):** Validates up to 5 10-digit contacts and dispatches alerts through the Fast2SMS BulkV2 API when `FAST2SMS_API_KEY` is configured.
- **Medication Reminders & Diagnostics:** Local notification scheduling on Android (`flutter_local_notifications` + `timezone`) and a `GET /health/check` diagnostics endpoint checking Python runtime, Supabase connectivity, Gemini configuration, and required environment variables.

---

## Technology Stack

| Layer | Technologies | Responsibility |
| :--- | :--- | :--- |
| **Web Frontend (`frontend/`)** | React 18, Vite 5, Tailwind CSS 3, React Router v6, Recharts, Framer Motion, Lucide React | Desktop/browser UI for AI chat, vitals radar chart, medication/food conflict checker, reminders, and SOS view |
| **Mobile App (`mobile_flutter/`)** | Flutter (Dart SDK ^3.11), `supabase_flutter`, `http`, `fl_chart`, `speech_to_text`, `flutter_tts`, `geolocator`, `flutter_local_notifications`, `file_picker`, `image_picker` | Android-first mobile client with Supabase Auth, persisted vitals, PDF/image upload, local notifications, and native SMS SOS |
| **Backend (`backend/`)** | Python 3, FastAPI, Uvicorn, `google-generativeai`, PyMuPDF (`fitz`), Pillow, `supabase`, `httpx` / `requests` | REST API, Gemini prompt assembly, PDF/image report extraction, Fast2SMS SOS gateway, optional Ollama proxy (`/ai/query`) |
| **Database & Auth (`supabase/`)** | Supabase (PostgreSQL + Auth + Row-Level Security) | User accounts, `health_metrics`, `food_conflicts`, `sos_events`, and `emergency_contacts` |

---

## Architecture

```mermaid
flowchart LR
    subgraph Clients["Clients"]
        Web["React Web App (frontend/)<br/>Vite :5173"]
        Mobile["Flutter Android App (mobile_flutter/)<br/>Supabase Auth + Native SMS/GPS"]
    end

    subgraph Backend["FastAPI Service (backend/main.py :8000)"]
        Chat["POST /health/assistant"]
        Doc["POST /health/analyze-document<br/>PyMuPDF / Pillow"]
        Metrics["GET/POST /health/metrics|update"]
        Conflicts["POST /food/conflicts"]
        SOS["POST /sos/alert"]
    end

    subgraph External["External Services"]
        Gemini["Google Gemini API<br/>(gemini-2.5-flash)"]
        Supa[("Supabase<br/>Auth + Postgres RLS")]
        Fast2SMS["Fast2SMS API"]
        Ollama["Ollama (optional /ai/query)"]
    end

    Web -->|"/health/assistant"| Chat
    Mobile -->|"Chat & Doc Upload"| Chat
    Mobile -->|"Multipart PDF/Image"| Doc
    Mobile -->|"Auth & Direct Table RLS"| Supa

    Chat -->|"Fetch latest vitals"| Supa
    Chat -->|"generate_content"| Gemini
    Doc -->|"generate_content"| Gemini
    Metrics <--> Supa
    Conflicts -->|"Async executor insert"| Supa
    SOS --> Fast2SMS
    Backend -.->|"Optional OLLAMA_URL"| Ollama
```

---

## Project Structure

```text
adhira_ai/
├── backend/
│   ├── main.py                              # FastAPI routes, Gemini prompts, PyMuPDF, Fast2SMS, conflict engine
│   ├── db.py                                # Supabase client initialization
│   ├── requirements.txt                     # Python dependencies
│   ├── food_conflicts_schema.sql            # food_conflicts table + RLS policies
│   └── supabase_migration_add_metrics.sql   # Additional metric columns migration
├── frontend/                                # React + Vite web application (migrated from ADHIRA-HackBIOS2025)
│   ├── src/
│   │   ├── pages/                           # ChatPage, Dashboard, Medicines, FoodConflictPage, Reminders, SOS
│   │   ├── components/                      # Layout, Sidebar, HealthCard, HealthStatsChart, FoodConflictDetector
│   │   └── utils/tts.js                     # StreamElements + Web Speech synthesis fallback
│   ├── .env.example
│   └── package.json
├── mobile_flutter/
│   ├── lib/
│   │   ├── app/                             # AdhiraApp splash, auth gate, 5-tab navigation shell
│   │   ├── core/network/                    # ApiClient & ApiEndpoints
│   │   ├── pages/                           # Chat, VoiceAssistant, Dashboard, Medicines, FoodConflict, Reminders, SOS, Auth
│   │   └── services/                        # HealthAssistantApiService, AuthService, NotificationService, Android SMS SOS
│   └── pubspec.yaml
├── supabase/migrations/
│   ├── health_metrics.sql                   # health_metrics schema + RLS
│   └── sos_events.sql                       # sos_events schema + RLS
├── config.py                                # Shared .env loader and Gemini model config
├── env.example                              # Root/backend environment template
└── docs/assets/                             # Genuine screenshots and demo videos
```

---

## Technical Implementation

- **Context Injection Without Blocking Chat:** In `/health/assistant`, Supabase metric retrieval is wrapped in a `try/except` block so transient database failures degrade gracefully instead of blocking Gemini responses. User-reported symptoms in the prompt are explicitly prioritized over stored vitals.
- **Non-Blocking Conflict Persistence:** `POST /food/conflicts` computes medication–food intersections synchronously in memory and dispatches `_persist_food_conflict` via `asyncio.get_event_loop().run_in_executor(...)` so DB latency or a missing `food_conflicts` table never stalls the UI response.
- **Document Processing Boundaries:** `/health/analyze-document` enforces a 10 MB file size cap (`413`), strict MIME allowlist (`400`), scanned-PDF detection (`422` when PyMuPDF extracts zero text, prompting the user to upload an image instead), and a 12,000-character prompt budget.
- **Row-Level Security in Supabase:** All SQL schemas in [supabase/migrations/](./supabase/migrations) and [backend/food_conflicts_schema.sql](./backend/food_conflicts_schema.sql) enable RLS and restrict `SELECT`, `INSERT`, and `UPDATE` policies to `auth.uid() = user_id`.
- **Web vs. Mobile Scope Distinction:**
  - The React web client (`frontend/`) connects directly to `POST /health/assistant`, uses browser `localStorage` (`health_metrics_data`) for dashboard edits, and runs medication/food conflict detection and reminder toggles in client state.
  - The Flutter mobile client (`mobile_flutter/`) adds Supabase authentication, remote `health_metrics` / `emergency_contacts` / `sos_events` persistence, multipart report upload (`/health/analyze-document`), local scheduled notifications, and Android-native SMS SOS with location links.

---

## Getting Started

### Prerequisites

- **Python** 3.11+ (for FastAPI backend)
- **Node.js** 18+ and **npm** (for React web frontend)
- **Flutter SDK** (for Android mobile app)
- **Google Gemini API key** (`GOOGLE_API_KEY`)
- **Supabase project** (`SUPABASE_URL`, `SUPABASE_KEY`) for authentication and mobile persistence

### 1. Configure Environment Variables

Copy the root environment template and populate your keys:

```bash
cp env.example .env
# PowerShell: Copy-Item env.example .env
```

Optionally configure the web frontend API base URL (defaults to `http://localhost:8000`):

```bash
cp frontend/.env.example frontend/.env
# PowerShell: Copy-Item frontend/.env.example frontend/.env
```

### 2. Database Setup (Supabase)

Run the SQL migrations in your Supabase SQL Editor in order:

1. [supabase/migrations/health_metrics.sql](./supabase/migrations/health_metrics.sql)
2. [backend/supabase_migration_add_metrics.sql](./backend/supabase_migration_add_metrics.sql)
3. [supabase/migrations/sos_events.sql](./supabase/migrations/sos_events.sql)
4. [backend/food_conflicts_schema.sql](./backend/food_conflicts_schema.sql)

### 3. Start the FastAPI Backend

`backend/main.py` imports `config.py` from the repository root and loads `.env` from the root directory:

```bash
cd backend
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Verify health diagnostics at `http://localhost:8000/health/check` and interactive OpenAPI docs at `http://localhost:8000/docs`.

### 4. Start the Web Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Production build:

```bash
cd frontend
npm run build
```

### 5. Run the Flutter Mobile App (Optional)

Update the Supabase URL/anon key in [mobile_flutter/lib/main.dart](./mobile_flutter/lib/main.dart) and backend `baseUrl` in [mobile_flutter/lib/core/network/api_client.dart](./mobile_flutter/lib/core/network/api_client.dart) for your environment (for an Android emulator against a local backend, run `adb reverse tcp:8000 tcp:8000` and point `baseUrl` to `http://localhost:8000`):

```bash
cd mobile_flutter
flutter pub get
flutter run
```

---

## Environment Variables

Root `.env` (see [env.example](./env.example)):

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `GOOGLE_API_KEY` | Yes | — | Google Gemini API key for chat and document analysis |
| `GEMINI_MODEL` | No | `gemini-2.5-flash` | Gemini model ID used by `Config.GEMINI_MODEL` |
| `BASE_PROMPT` | No | Built-in prompt | Fallback persona override in `config.py` |
| `SUPABASE_URL` | For DB features | — | Supabase project URL (also accepts `SUPABASE_PROJECT_URL`) |
| `SUPABASE_KEY` | For DB features | — | Supabase anon/public key (also accepts `SUPABASE_API_KEY`) |
| `FAST2SMS_API_KEY` | Optional | — | Enables `POST /sos/alert` SMS dispatch via Fast2SMS |
| `OLLAMA_URL` | Optional | `http://localhost:11434` | Enables `POST /ai/query` local/remote Ollama proxy |

Frontend `frontend/.env` (see [frontend/.env.example](./frontend/.env.example)):

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | No | `http://localhost:8000` | Base URL for FastAPI backend calls from `ChatPage.jsx` |

---

## Engineering Challenges & Decisions

1. **Scanned vs. Digital Lab PDFs:** Medical lab reports arrive either as text-selectable PDFs or smartphone photos/scanned PDFs. Rather than forcing every file through OCR or failing silently, `/health/analyze-document` extracts text locally with PyMuPDF first (avoiding base64 token bloat for multi-page lab PDFs) and returns HTTP `422` when no extractable text is found, instructing the client to submit a photo for Gemini Vision.
2. **Fail-Safe Background Persistence for Conflict Checks:** Early iterations of `/food/conflicts` risked blocking or failing user-facing interaction checks if the `food_conflicts` table had not yet been migrated in Supabase. Separating the deterministic rule evaluation (in-memory) from history logging (background thread via `run_in_executor`) keeps conflict checks fast and resilient.
3. **Android-First SOS Delivery:** Relying solely on a paid third-party SMS gateway fails when account credits expire or network connectivity drops. The Flutter app prioritizes native Android SMS dispatch + `geolocator` GPS links, falling back to an SMS intent (`url_launcher`) so the user can still send an alert directly from their device.
4. **Hardcoded Network/Supabase Configuration Limitation:** `mobile_flutter` currently embeds a Supabase URL/key in `main.dart` and a LAN IP in `api_client.dart`. During local verification when that Supabase host did not resolve in DNS, the backend `/health/assistant` and React web app operated normally while authenticated mobile sessions could not connect until pointed at an active Supabase project.

---

## Future Improvements

- Wire `frontend/` Dashboard, Medicines, Food Conflicts, and Reminders pages to the FastAPI/Supabase endpoints instead of browser `localStorage` and local component state.
- Move Flutter's Supabase configuration and backend `baseUrl` out of Dart source constants into `--dart-define` build-time configuration.
- Add automated backend unit/integration tests (FastAPI `TestClient` with mocked Gemini/Supabase clients) and Flutter widget tests.
- Restrict backend CORS `allow_origins` via environment configuration before production deployment and validate Supabase JWTs server-side on user-scoped routes.

---

## License

MIT
