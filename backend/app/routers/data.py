from fastapi import APIRouter
from pydantic import BaseModel
from sqlalchemy import text
from ..db import engine
router=APIRouter()
@router.get('/experiences')
def experiences():
 with engine.connect() as c:return [dict(r) for r in c.execute(text('SELECT * FROM founder_experiences ORDER BY created_at DESC')).mappings().all()]
@router.get('/documents')
def documents():
    with engine.connect() as c:
        return [
            dict(r)
            for r in c.execute(
                text('SELECT * FROM document_guides ORDER BY name')
            ).mappings().all()
        ]
@router.get('/startups')
def startups():
 with engine.connect() as c:return [dict(r) for r in c.execute(text('SELECT * FROM startups ORDER BY created_at DESC')).mappings().all()]
class StartupIn(BaseModel):
 name:str;tagline:str|None=None;industry:str|None=None;stage:str='Idea';problem:str|None=None;solution:str|None=None;target_customer:str|None=None;business_model:str|None=None;usp:str|None=None
@router.post('/startups')
def create_startup(p:StartupIn):
 with engine.begin() as c:return dict(c.execute(text('INSERT INTO startups(name,tagline,industry,stage,problem,solution,target_customer,business_model,usp) VALUES(:name,:tagline,:industry,:stage,:problem,:solution,:target_customer,:business_model,:usp) RETURNING *'),p.model_dump()).mappings().one())
@router.get('/roadmap/{startup_id}')
def roadmap(startup_id:str):
 with engine.connect() as c:return [dict(r) for r in c.execute(text('SELECT * FROM roadmap_tasks WHERE startup_id=:id ORDER BY sort_order'),{'id':startup_id}).mappings().all()]
class ExperimentIn(BaseModel):
 startup_id:str;hypothesis:str;experiment:str|None=None;result:str|None=None;learning:str|None=None;next_action:str|None=None;status:str='Planned'
@router.post('/experiments')
def create_experiment(p:ExperimentIn):
 with engine.begin() as c:return dict(c.execute(text('INSERT INTO experiments(startup_id,hypothesis,experiment,result,learning,next_action,status) VALUES(:startup_id,:hypothesis,:experiment,:result,:learning,:next_action,:status) RETURNING *'),p.model_dump()).mappings().one())
@router.get('/experiments/{startup_id}')
def get_experiments(startup_id:str):
 with engine.connect() as c:return [dict(r) for r in c.execute(text('SELECT * FROM experiments WHERE startup_id=:id ORDER BY created_at DESC'),{'id':startup_id}).mappings().all()]
