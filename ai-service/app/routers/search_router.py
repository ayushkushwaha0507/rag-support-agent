from fastapi import APIRouter
from app.schemas.query_request import QueryRequest
from app.services.embed_service import generate_query_embedding

router = APIRouter()

@router.post("/embed-query")
def emded_query(req: QueryRequest):
    print("------------COme")
    embedding = generate_query_embedding(req.query)
    print("________________GOO")
    return{
        "embedding": embedding
    }