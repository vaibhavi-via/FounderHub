from fastapi import APIRouter
router = APIRouter()
DOCUMENTS = [
    {"id":1,"name":"Founder Agreement","stage":"Team","purpose":"Defines roles, responsibilities and ownership between founders.","requirements":"Founder details, roles and ownership terms.","status":"Not Started"},
    {"id":2,"name":"Business Registration Guide","stage":"Company Setup","purpose":"Explains the information and steps relevant to formal business setup.","requirements":"Depends on country and business structure.","status":"Not Started"},
    {"id":3,"name":"Basic IP Checklist","stage":"MVP","purpose":"Helps founders identify intellectual-property items that may need attention.","requirements":"List of brand, code, content and other relevant assets.","status":"Not Started"},
    {"id":4,"name":"Customer Interview Notes","stage":"Validation","purpose":"Keeps validation conversations structured and comparable.","requirements":"Questions, participant notes and findings.","status":"Completed"}
]
@router.get("/")
def list_documents():
    return DOCUMENTS
