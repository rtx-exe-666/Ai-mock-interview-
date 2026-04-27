# 🎤 Coach Alex — AI Mock Interview App

A full-stack AI mock interview coach with a **live animated avatar** that changes expression based on your performance. Powered by Claude (Anthropic).

---

## 📁 Project Structure

```
mock-interview-coach/
├── backend/
│   ├── server.js          # Express API server
│   ├── package.json
│   └── .env.example       # Copy this to .env and add your API key
└── frontend/
    └── index.html         # Single-file frontend (served by backend)
```

---

## 🚀 Quick Start

### Step 1 — Prerequisites

- **Node.js v18+** installed → https://nodejs.org
- An **Anthropic API key** → https://console.anthropic.com

### Step 2 — Clone / download the project

```bash
# If using git:
git clone <your-repo-url>
cd mock-interview-coach
```

### Step 3 — Install backend dependencies

```bash
cd backend
npm install
```

### Step 4 — Add your API key

```bash
# In the backend/ directory:
cp .env.example .env
```

Open `.env` and replace the placeholder:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxx
PORT=3000
```

### Step 5 — Start the server

```bash
# Still inside backend/
npm start
```

You should see:

```
🎤 Mock Interview Coach running at http://localhost:3000
```

### Step 6 — Open the app

Open your browser and go to:

```
http://localhost:3000
```

> The backend serves the `frontend/index.html` file automatically.

---

## 🎯 How to Use

1. **Choose your interview type** when Coach Alex greets you:
   - General/HR, Technical, Behavioral, Subject, or Coding
2. **Tell the coach your role/domain** (e.g., Frontend Developer, Data Scientist, UPSC)
3. **Pick difficulty**: Beginner / Intermediate / Advanced
4. **Answer questions** — the coach gives feedback after each answer
5. Watch the **avatar** change expression live:
   - 😊 Neutral/Greeting
   - 🤔 Thinking/Processing
   - 👍 Great answer!
   - 💡 Tip/Hint
   - 🎯 Constructive feedback
6. A **mini scorecard** (Clarity / Relevance / Confidence) updates every 3 questions
7. Type **`/stop`** anytime (or the End Interview button) for your full report

---

## 🔧 Development Mode (auto-reload)

```bash
cd backend
npm run dev
```

This uses `nodemon` to auto-restart the server on file changes.

---

## 🌐 Deploying to the Web

### Option A — Railway (easiest)
1. Push the `backend/` folder to a GitHub repo
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Set the `ANTHROPIC_API_KEY` environment variable in Railway dashboard
4. Update `API_URL` in `frontend/index.html` to your Railway URL

### Option B — Render
1. Same steps as Railway
2. Set build command: `npm install`
3. Set start command: `node server.js`

### Option C — Self-host with PM2
```bash
npm install -g pm2
cd backend
pm2 start server.js --name "interview-coach"
pm2 save
```

---

## 🛠 Customization

| What to change | Where |
|---|---|
| AI model (e.g. claude-opus-4-5 → claude-haiku) | `backend/server.js` line with `model:` |
| Max questions (default 8) | `frontend/index.html` — `questionCount >= 8` check |
| Color theme | `frontend/index.html` — `:root` CSS variables |
| Coach name | `frontend/index.html` — search "Coach Alex" |
| System prompt / interview rules | `backend/server.js` — `SYSTEM_PROMPT` constant |

---

## 📦 Tech Stack

| Layer | Tech |
|---|---|
| Backend | Node.js + Express |
| AI | Anthropic Claude (claude-opus-4-5) |
| Frontend | Vanilla HTML/CSS/JS (zero dependencies) |
| Fonts | DM Serif Display + DM Sans (Google Fonts) |

---

## ❓ Troubleshooting

**"Connection error" in the chat:**
→ Make sure the backend is running (`npm start` in `backend/`)

**"Invalid API key" error:**
→ Double-check your `.env` file — the key should start with `sk-ant-`

**Port 3000 already in use:**
→ Change `PORT=3001` in `.env`, then update `API_URL` in `frontend/index.html`

**Frontend not updating after edits:**
→ Hard-refresh the browser (Ctrl+Shift+R / Cmd+Shift+R)
