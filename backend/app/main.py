from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .routers.ai import router as ai_router
from .routers.data import router as data_router
from .routers.ocr import router as ocr_router
app=FastAPI(title='FounderHub API',version='1.0.0')
app.add_middleware(CORSMiddleware,allow_origins=[x.strip() for x in settings.cors_origins.split(',')],allow_credentials=True,allow_methods=['*'],allow_headers=['*'])
app.include_router(ai_router,prefix='/api/ai',tags=['AI']);app.include_router(data_router,prefix='/api',tags=['FounderHub']);app.include_router(ocr_router,prefix='/api/ocr',tags=['OCR'])
@app.get('/')
def root():return {'message':'FounderHub API'}
@app.get('/health')
def health():return {'status':'ok'}
