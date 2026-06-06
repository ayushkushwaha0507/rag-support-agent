from pydantic import BaseModel

class GenerateRequest(BaseModel):
    question: str
    context: str