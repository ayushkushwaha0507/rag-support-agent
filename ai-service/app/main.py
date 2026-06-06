from fastapi import FastAPI
from app.routers import document_router 
from app.routers import search_router
from app.routers import generate_router

app = FastAPI()

app.include_router(document_router.router)
app.include_router(search_router.router)
app.include_router(generate_router.router)

@app.get("/")
def health_check() :
    return{
        "msg" : "FastAPI is Running"
    }
