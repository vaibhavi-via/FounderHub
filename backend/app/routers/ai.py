from fastapi import APIRouter
from pydantic import BaseModel
from ..ai_service import analyze_idea

router = APIRouter()

class IdeaRequest(BaseModel):
    idea: str

@router.post("/idea-analysis")
def idea_analysis(payload: IdeaRequest):
    return analyze_idea(payload.idea)
