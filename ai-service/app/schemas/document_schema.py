from pydantic import BaseModel

class ProcessDocumentRequest(BaseModel):
    documentId: int
    filePath: str