# 🏋️ AI Fitness Coach

> A full-stack, AI-powered personal fitness application that runs **100% locally** on your machine — no cloud APIs, no subscriptions.

![AI Fitness Coach](https://img.shields.io/badge/AI-Fitness%20Coach-22c55e?style=for-the-badge&logo=openai&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Local%20LLM-000000?style=for-the-badge)

---

## 📸 Features at a Glance

| Feature | Description |
|---|---|
| 👤 **User Profiles** | Personalized profile with BMI, goals, experience level |
| 🏋️ **Workout Planner** | AI-generated 7-day weekly workout plans |
| 🥗 **Diet Planner** | Personalized daily meal plans with macros |
| 💬 **AI Chat Coach** | Real-time fitness Q&A with safety filtering |
| 📈 **Progress Tracker** | Weight logging with visual charts & AI analysis |
| 🧠 **Smart Recommendations** | Pattern detection & personalized insights |
| 🛡️ **Safety Filter** | Auto-detects injury keywords & gives safe responses |

---

## 🛠️ Tech Stack

### Backend
- **Python Flask** — REST API server
- **Ollama** — Local LLM runner (runs AI models on your PC)
- **MongoDB + PyMongo** — Persistent data storage
- **Flask-CORS** — Cross-origin resource sharing
- **Python-dotenv** — Environment configuration

### Frontend
- **React 18 + Vite** — Fast modern UI framework
- **Tailwind CSS** — Premium dark-mode styling
- **Framer Motion** — Smooth animations & transitions
- **Recharts** — Weight progress data visualization
- **React Hot Toast** — Beautiful notifications
- **Axios** — HTTP client for API communication
- **React Router DOM** — Client-side routing

### AI Engine
- **Ollama** — Runs LLMs locally (no internet required)
- **Supported Models**: `mistral`, `llama3`, `llama3.2:1b`

---

## 📦 Prerequisites

Make sure these are installed on your machine:

1. **Python 3.10+** — [Download](https://www.python.org/downloads/)
2. **Node.js 18+** — [Download](https://nodejs.org/)
3. **MongoDB** — [Download](https://www.mongodb.com/try/download/community)
4. **Ollama** — [Download](https://ollama.com/)

---

## ⚡ Quick Start

### Step 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-fitness-coach.git
cd ai-fitness-coach
```

### Step 2 — Set Up Python Virtual Environment
```bash
python -m venv venv

# Windows
.\venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

### Step 3 — Install Python Dependencies
```bash
pip install -r requirements.txt
```

### Step 4 — Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### Step 5 — Configure Environment Variables
```bash
# Copy the example env file
cp .env.example .env
```

Edit `.env` with your settings:
```env
MONGO_URI=mongodb://localhost:27017/
MONGO_DB=ai_fitness
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
FLASK_PORT=5000
FLASK_DEBUG=True
```

### Step 6 — Pull an AI Model via Ollama
```bash
# Recommended (best quality)
ollama pull mistral

# Lightweight option (faster on low-end hardware)
ollama pull llama3.2:1b
```

---

## 🚀 Running the Application

Open **3 separate terminals** and run each command:

### Terminal 1 — Start MongoDB
```bash
mongod --dbpath "C:\data\db"
# Mac/Linux: mongod --dbpath ~/data/db
```
> ✅ Wait for: `Waiting for connections on port 27017`

### Terminal 2 — Start Flask Backend
```bash
.\venv\Scripts\python.exe app.py
# Mac/Linux: python app.py
```
> ✅ Wait for: `Running on http://127.0.0.1:5000`

### Terminal 3 — Start React Frontend
```bash
cd frontend
npm run dev
```
> ✅ Wait for: `Local: http://localhost:5173/`

### Terminal 4 — Ensure Ollama is Running
```bash
ollama serve
```
> ✅ Ollama usually auto-starts. Only run this if AI features fail.

### Open in Browser
```
http://localhost:5173
```

---

## 📁 Project Structure

```
AI Fitness/
├── app.py                    # Flask application entry point
├── .env                      # Environment configuration
├── .env.example              # Example environment file
├── requirements.txt          # Python dependencies
├── test_api.py               # API test script
│
├── backend/
│   ├── __init__.py
│   ├── ai_engine.py          # AI prompt builders + Ollama interface
│   ├── database.py           # MongoDB connection & collections
│   └── routes/
│       ├── __init__.py
│       ├── user_routes.py    # User profile endpoints
│       └── ai_routes.py      # All AI feature endpoints
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/
        │   ├── Layout.jsx
        │   └── Sidebar.jsx
        ├── context/
        │   └── UserContext.jsx   # Global state management
        ├── pages/
        │   ├── SetupPage.jsx     # Profile creation wizard
        │   ├── Dashboard.jsx     # Main dashboard
        │   ├── WorkoutPage.jsx   # Workout plan generator
        │   ├── DietPage.jsx      # Diet plan generator
        │   ├── ChatPage.jsx      # AI fitness chat
        │   ├── ProgressPage.jsx  # Progress tracker
        │   └── ProfilePage.jsx   # Profile management
        └── services/
            └── api.js            # All API call functions
```

---

## 🔌 API Endpoints

### User
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/profile` | Create new user profile |
| GET | `/api/user/profile/:id` | Get user profile |
| PUT | `/api/user/profile/:id` | Update user profile |

### AI Features
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/workout/:id` | Generate workout plan |
| GET | `/api/ai/workout/history/:id` | Get workout history |
| POST | `/api/ai/diet/:id` | Generate diet plan |
| GET | `/api/ai/diet/history/:id` | Get diet history |
| POST | `/api/ai/chat/:id` | Send chat message |
| GET | `/api/ai/chat/history/:id` | Get chat history |
| POST | `/api/ai/progress/:id` | Log progress entry |
| POST | `/api/ai/progress/analyze/:id` | AI progress analysis |
| GET | `/api/ai/progress/history/:id` | Get progress history |
| GET | `/api/ai/recommendations/:id` | Get smart recommendations |
| GET | `/api/ai/stats/:id` | Get dashboard stats |
| GET | `/api/health` | Health check |

---

## 🔒 Safety Features

The AI Chat feature includes a **built-in Safety Filter** that:
- Detects keywords like: `pain`, `injury`, `hurt`, `surgery`, `dizzy`, `chest pain`, etc.
- Automatically routes to a safety-focused prompt
- Advises rest, light activity, and consulting medical professionals
- Prevents dangerous or extreme fitness advice

---

## 🎨 Design Highlights

- **Dark Mode** glassmorphism UI with neon green (`#22c55e`) accents
- **Responsive** layout for all screen sizes
- **Micro-animations** powered by Framer Motion
- **Area Charts** for weight progress visualization
- **Google Fonts** — Outfit (display) + Inter (body)
- **Premium card components** with frosted glass effects

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Built with ❤️ using Flask, React, MongoDB & Ollama.

---

> ⭐ If you find this project useful, please give it a star on GitHub!
