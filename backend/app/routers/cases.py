from fastapi import APIRouter
router = APIRouter()
CASES = [
    {"id":1,"title":"Student SaaS founder","industry":"SaaS","stage":"Validation","problem":"Students were not sure they needed the product.","action":"Interviewed 30 target users.","result":"18 showed interest; price was the biggest concern.","learning":"Interest alone did not prove willingness to pay.","next_action":"Test two pricing options."},
    {"id":2,"title":"Campus marketplace founder","industry":"Marketplace","stage":"MVP","problem":"Too few users joined at launch.","action":"Focused on one college instead of multiple cities.","result":"User activity increased after concentrating on one community.","learning":"A narrow launch can make early growth easier.","next_action":"Repeat the playbook at another campus."},
    {"id":3,"title":"EdTech founder","industry":"EdTech","stage":"Early Users","problem":"Users liked the demo but did not return.","action":"Tracked weekly user feedback.","result":"Most users wanted one specific feature.","learning":"Retention revealed the real product priority.","next_action":"Build the most requested feature."}
]
@router.get("/")
def list_cases():
    return CASES
