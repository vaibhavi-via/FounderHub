from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class Startup(BaseModel):
    name: str
    idea: str
    industry: str = "Technology"
    stage: str = "Idea"

@router.post("/")
def create_startup(startup: Startup):
    return {"message": "Startup created", "startup": startup.model_dump()}

@router.get("/demo")
def demo_startup():
    return {
        "name": "EduMate AI",
        "idea": "AI-powered learning assistant for diploma students",
        "industry": "EdTech",
        "stage": "Validation",
        "progress": 42,
        "next_action": "Interview 20 target users"
    }
