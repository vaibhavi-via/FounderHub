from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .routers import startup, ai, cases, documents

app = FastAPI(title="FounderHub API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(startup.router, prefix="/api/startups", tags=["Startups"])
app.include_router(ai.router, prefix="/api/ai", tags=["AI"])
app.include_router(cases.router, prefix="/api/cases", tags=["Founder Cases"])
app.include_router(documents.router, prefix="/api/documents", tags=["Documents"])

@app.get("/")
def root():
    return {"name": "FounderHub API", "status": "running"}

@app.get("/health")
def health():
    return {"status": "ok"}
