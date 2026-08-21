import os
from dotenv import load_dotenv
load_dotenv()

class Settings:
    database_url = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/founderhub")
    groq_api_key = os.getenv("GROQ_API_KEY", "")
    groq_model = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")
    secret_key = os.getenv("SECRET_KEY", "local-secret")
    cors_origins = [x.strip() for x in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")]
    ai_demo_mode = os.getenv("AI_DEMO_MODE", "true").lower() == "true"

settings = Settings()
