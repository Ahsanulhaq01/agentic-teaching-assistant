# Agentic Teaching Assistant for Computer Science

Agentic Teaching Assistant for CS is a web application that helps computer science students learn programming and data structures & algorithms through guided, AI-assisted practice. Instead of only giving answers, the assistant explains concepts, offers hints, breaks problems into steps, and gives feedback on student code, so learners are guided toward the solution Socratically. Students browse topics and lessons, practice problems in a code editor, submit their work for evaluation, and track their progress, while the agentic layer powered by a language model keeps every response grounded in the learning experience.

## Tech Stack

### Frontend
- React (with vite is the build tool and dev server)

### Backend
- Node.js + Express (REST API, authentication, validation)

### Database
- MongoDB (with Mongoose ODM)

### AI Agent
- Python + Flask (explanation, hints, steps, feedback, chat endpoints backed by an LLM)

### How to Run

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev` → open the printed localhost URL

### Backend
1. `cd backend`
2. `npm install`
3. `node index.js` → API responds with "API Running" on http://localhost:5000

### AI Agent
1. `cd ai-agent`
2. `python -m venv venv && source venv/bin/activate` (on Windows: `venv\Scripts\activate`)
3. `pip install -r requirements.txt && python app.py` → JSON status on http://localhost:8000

## Environment variables

Each service reads its configuration from a `.env` file (never committed to git):

- `backend/.env`
  - `PORT` — port the Express API listens on (5000)
  - `MONGO_URI` — MongoDB connection string (`mongodb://localhost:27017/agentic-ta`)
  - `JWT_SECRET` — secret used to sign auth tokens; replace the placeholder with a strong random value before any real deployment
- `ai-agent/.env`
  - `PORT` — port the Flask AI agent listens on (8000)
  - `GEMINI_API_KEY` — your OpenAI API key; keep it private

## Project Structure (Planned)

```text
Agentic-Teaching-Assistant/
├── frontend/
├── backend/
├── ai-agent/
├── docs/
└── README.md

```

---

## Author

**Ahsanulhaq**  
Registration No: BSSE-231357  
Department of Computer Science  
Islamia College Peshawar

**Supervisor:** Mansoor Nasir

---

## Note

This repository will be updated regularly as the development progresses.