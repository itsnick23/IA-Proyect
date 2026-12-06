from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.ai_service import extract_receipt_data
from app.schemas.receipt import ReceiptExtraction

router = APIRouter(prefix="/receipts", tags=["receipts"])

@router.post("/scan", response_model=ReceiptExtraction)
async def scan_receipt(file: UploadFile = File(...)):
    # Validar que sea una imagen
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="El archivo debe ser una imagen (JPG, PNG)")
    
    # Leer los bytes de la imagen
    contents = await file.read()
    
    # Llamar al servicio de IA
    extracted_data = await extract_receipt_data(contents)
    
    if not extracted_data:
        raise HTTPException(status_code=500, detail="No se pudo procesar la imagen")
    
    return extracted_data