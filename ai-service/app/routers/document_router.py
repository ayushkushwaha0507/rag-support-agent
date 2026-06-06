from fastapi import APIRouter
from app.schemas.document_schema import ProcessDocumentRequest
from app.services.document_processor import process_document

router = APIRouter()

@router.post("/process-document")
def process(req: ProcessDocumentRequest):
    result = process_document(req.filePath)

    return{
        "documentId": req.documentId,
        "totalChunks": result["totalChunks"],
        "chunks" : result["chunks"]
    }