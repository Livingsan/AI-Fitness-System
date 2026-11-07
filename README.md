# AI Fitness Coach: Full-Stack Local AI Health Platform

A full-stack, intelligent fitness web application powered by locally hosted Large Language Models (LLMs) via Ollama. The platform provides hyper-personalized 7-day workout generation, adaptive diet planning, interactive AI fitness coaching with safety safeguards, and dynamic progress analytics with real-time metric visualization.

## Preview

![AI Fitness Coach Dashboard](screenshots/dashboard.jpg)

### Workout Planner

![Workout Planner](screenshots/Workout%20Planner.jpg)

### Diet Planner

![Diet Planner](screenshots/Diet%20Planner.jpg)

### AI Chat Coach

![AI Fitness Chat](screenshots/AI%20Fitness%20Chat.jpg)

> **Note:** This project is provided as-is for learning, development, and demonstration purposes. All AI features run 100% locally with zero cloud API costs and full data privacy.

---

## Features

### 🏋️ User & Training Experience

- **Interactive Glassmorphic Interface:** Premium dark-themed design built with Tailwind CSS, custom blur filters, and fluid Framer Motion animations.
- **Dynamic Onboarding & Health Profiles:** Automatic BMI classification, metabolic metric tracking, goal setting (fat loss, muscle gain, maintenance, endurance), and activity profiling.
- **AI 7-Day Workout Generator:** Produces structured weekly training splits customized to user experience level, equipment constraints, target muscle groups, and recovery cycles.
- **Tailored Nutrition & Diet Planner:** Generates macro-balanced meal schedules (breakfast, lunch, dinner, snacks) aligned with caloric targets and personal dietary requirements.
- **Interactive AI Fitness Coach:** Real-time conversational AI trained on health contexts, equipped with history retention and memory across sessions.
- **Intelligent Safety & Injury Filter:** Real-time rule-based keyword interceptor that detects physical pain or injury symptoms and reroutes advice toward rest and clinical consultation.
- **Progress Analytics & Charts:** Interactive weight tracking graphs powered by Recharts, calculating total weight variance, trends, and milestone pacing.
- **Automated Health Pattern Detection:** AI-driven historical trend analysis that evaluates weekly consistency, identifies progress plateaus, and recommends adjustments.

### ⚙️ System & Backend Architecture

- **Context-Injected Prompt Engine:** Custom Python prompt orchestration pipeline that pulls real-time user metrics from MongoDB and injects them directly into LLM prompts.
- **Zero-Cloud Local Inference:** Complete offline AI capabilities utilizing local models (Mistral 7B, Llama 3, or Llama 3.2 1B) through Ollama.
- **RESTful API Service:** Modular Flask application with decoupled blueprints separating user profiles, AI routines, analytics, and health-check endpoints.
- **Persistent Document Storage:** MongoDB integration via PyMongo for profiles, chat histories, generated plans, and timestamped progress logs.
- **Environment Isolation & Security:** Sensitive configs and local database URIs isolated into environment variables, strictly excluded from version control.

---

## Screenshots

### Main Dashboard

![AI Fitness Dashboard](screenshots/dashboard.jpg)

### Workout Planner

![Workout Planner](screenshots/Workout%20Planner.jpg)

### AI Fitness Chat

![AI Fitness Chat](screenshots/AI%20Fitness%20Chat.jpg)

### Diet Planner

![Diet Planner](screenshots/Diet%20Planner.jpg)

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion |
| **Data Visualization & Alerts** | Recharts, Lucide React Icons, React Hot Toast |
| **Backend API** | Python 3.10+, Flask, Flask-CORS |
| **Database** | MongoDB 8.x (PyMongo Driver) |
| **AI Runtime & Models** | Ollama, Mistral 7B / Llama 3 / Llama 3.2 1B |
| **Architecture Pattern** | Decoupled MVC / RESTful API with Dynamic Context Injection |

---

## Getting Started

### Prerequisites

- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/) & npm
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [Ollama](https://ollama.com/)

---

### Installation

1. **Clone the Repository:**

   ```bash
   git clone <your-repo-url> "AI fitness"
   cd "AI fitness"
   ```

2. **Set Up Python Virtual Environment:**

   ```bash
   python -m venv venv

   # Windows
   .\venv\Scripts\activate

   # macOS / Linux
   source venv/bin/activate
   ```

3. **Install Backend Dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

4. **Install Frontend Dependencies:**

   ```bash
   cd frontend
   npm install
   cd ..
   ```

5. **Environment Configuration:**
   - Copy `.env.example` to create your local `.env` file:

     ```bash
     cp .env.example .env
     ```

   - Configure runtime parameters in `.env`:

     ```env
     MONGO_URI=mongodb://localhost:27017/
     MONGO_DB=ai_fitness
     OLLAMA_BASE_URL=http://localhost:11434
     OLLAMA_MODEL=mistral
     FLASK_PORT=5000
     FLASK_DEBUG=True
     ```

   - *Note: Keep your real `.env` file private; never publish credentials or connection strings.*

6. **Pull the Desired Ollama Model:**

   ```bash
   # Recommended for optimal fitness guidance:
   ollama pull mistral

   # Lightweight alternative for lower-spec hardware:
   ollama pull llama3.2:1b
   ```

---

## Running the Application

Open separate terminal windows to launch each component:

1. **Terminal 1 — Database (MongoDB):**
   ```powershell
   mongod --dbpath "C:\data\db"
   ```

2. **Terminal 2 — AI Runtime (Ollama):**
   ```powershell
   ollama serve
   ```

3. **Terminal 3 — Flask Backend Server:**
   ```powershell
   .\start_backend.bat
   # Or alternatively:
   .\venv\Scripts\python.exe app.py
   ```

4. **Terminal 4 — React Frontend Application:**
   ```powershell
   .\start_frontend.bat
   # Or alternatively:
   cd frontend && npm run dev
   ```

Access the web interface at: **http://localhost:5173**

---

## Project Structure

```text
AI fitness/
├── .env.example              # Public environment configuration template
├── .env                      # Local configuration (git-ignored)
├── .gitignore                # Git exclusion rules
├── requirements.txt          # Python dependencies
├── app.py                    # Flask application entry point
├── start_backend.bat         # Windows automated backend launcher
├── start_frontend.bat        # Windows automated frontend launcher
├── README.md                 # Project documentation
│
├── backend/
│   ├── __init__.py           # Package initializer
│   ├── database.py           # MongoDB connection handler & collections
│   ├── ai_engine.py          # Prompt engineering & Ollama REST integration
│   └── routes/
│       ├── __init__.py       # Blueprint registrations
│       ├── user_routes.py    # User profile CRUD operations
│       └── ai_routes.py      # AI generation, chat, and analytics routes
│
└── frontend/
    ├── index.html            # Vite HTML document template
    ├── package.json          # Node package dependencies & scripts
    ├── vite.config.js        # Vite build & server configuration
    ├── tailwind.config.js    # Tailwind CSS styling configuration
    └── src/
        ├── App.jsx           # Main route orchestration
        ├── main.jsx          # React DOM entry point
        ├── index.css         # Custom styling & glassmorphic classes
        ├── components/
        │   ├── Layout.jsx    # Application shell wrapper
        │   └── Sidebar.jsx   # Collapsible navigation sidebar
        ├── context/
        │   └── UserContext.jsx # Global user state & session store
        ├── services/
        │   └── api.js        # Axios HTTP client & API route mappings
        └── pages/
            ├── Dashboard.jsx   # Metrics, stats, and quick actions
            ├── WorkoutPage.jsx # AI 7-day workout generator & logs
            ├── DietPage.jsx    # AI nutrition & meal plan generator
            ├── ChatPage.jsx    # Conversational fitness coach interface
            ├── ProgressPage.jsx# Weight trend charts & AI trend analysis
            ├── ProfilePage.jsx # Account settings & metric modification
            └── SetupPage.jsx   # First-time onboarding wizard
```

---

## API Endpoints Overview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/user/profile` | Create new athlete profile |
| `GET` | `/api/user/profile/:id` | Fetch profile details & health metrics |
| `PUT` | `/api/user/profile/:id` | Update profile attributes & goals |
| `POST` | `/api/ai/workout/:id` | Generate personalized 7-day workout plan |
| `GET` | `/api/ai/workout/history/:id` | Retrieve previously generated workouts |
| `POST` | `/api/ai/diet/:id` | Generate customized daily meal plans |
| `GET` | `/api/ai/diet/history/:id` | Retrieve diet plan history |
| `POST` | `/api/ai/chat/:id` | Send message to AI coach with safety check |
| `GET` | `/api/ai/chat/history/:id` | Retrieve chat message history |
| `POST` | `/api/ai/progress/:id` | Record periodic weight and workout logs |
| `POST` | `/api/ai/progress/analyze/:id` | Run AI analytical assessment on progress logs |
| `GET` | `/api/ai/stats/:id` | Compute summary metrics for dashboard |
| `GET` | `/api/health` | Service health status check |

---

## Security & Privacy Notice

This application is engineered for **local personal development, demonstration, and research**. All LLM inferences run completely offline on your host machine via Ollama, guaranteeing zero external telemetry or cloud leakage of sensitive health data. Because the application uses lightweight profile session tokens rather than multi-tenant enterprise authentication, it is strictly intended for local sandboxed execution and should not be exposed to the public internet without an upstream reverse proxy and authentication gateway.

---

## License & Disclaimer

This project is provided as-is for **learning, development, and demonstration purposes**. AI-generated fitness advice and meal plans should not replace consultation with certified healthcare professionals or licensed dietitians.

---

## Author

**LIVINGSAN**
