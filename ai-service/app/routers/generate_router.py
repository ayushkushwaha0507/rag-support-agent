from fastapi import APIRouter 
from app.schemas.generate_request import GenerateRequest
from app.services.llm_service import generate_answer

router = APIRouter()

@router.post("/generate-answer")
def generate(req: GenerateRequest):
    
    print("---------------come generate")
    answer = generate_answer(req.question, req.context)

    return{
        "answer" : answer
    }