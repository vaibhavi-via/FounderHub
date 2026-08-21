# FounderHub MVP

Guided startup journey platform for first-time founders.

Stack: React + Vite, FastAPI, PostgreSQL, SQLAlchemy/Alembic, Groq-ready AI, Tesseract-ready OCR.

Database name: `founderhub`

## Setup
1. Create a local PostgreSQL database named `founderhub`.
2. Copy `backend/.env.example` to `backend/.env`.
3. Replace the placeholder PostgreSQL password.
4. Put your Groq key in `GROQ_API_KEY` when ready.
5. Execute `backend/schema.sql`.
6. Execute `mock-data/seed_data.sql`.
7. Run backend: `uvicorn app.main:app --reload` from `backend`.
8. Run frontend: `npm install` then `npm run dev` from `client/founderhub`.

The included frontend has a demo dashboard, idea analysis, roadmap, founder cases, and documentation guidance.
