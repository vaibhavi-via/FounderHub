from fastapi import APIRouter,UploadFile,File,HTTPException
router=APIRouter()
@router.post('/extract')
async def extract(file:UploadFile=File(...)):
 try:
  import io,pytesseract
  from PIL import Image
  text=pytesseract.image_to_string(Image.open(io.BytesIO(await file.read())))
  return {'file_name':file.filename,'text':text,'status':'Extracted'}
 except Exception as e: raise HTTPException(500,detail=f'OCR failed. Install Tesseract and add it to PATH. {e}')
