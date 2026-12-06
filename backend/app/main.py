from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import receipts  # <-- Importar el nuevo router

app = FastAPI(title="ContaFlow AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registrar el router de comprobantes
app.include_router(receipts.router, prefix="/api")

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "El backend de ContaFlow AI está funcionando"}