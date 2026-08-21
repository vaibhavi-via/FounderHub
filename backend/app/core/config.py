from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict
class Settings(BaseSettings):
    database_url: str
    groq_api_key: str = ''
    groq_model: str = 'openai/gpt-oss-20b'
    ai_demo_mode: bool = False
    secret_key: str = 'local-secret'
    cors_origins: str = 'http://localhost:5173'
    model_config = SettingsConfigDict(
    env_file=Path(__file__).resolve().parents[2] / '.env',
    extra='ignore'
)
settings = Settings()
