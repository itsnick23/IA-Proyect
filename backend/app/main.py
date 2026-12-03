from fastapi import FastAPI

app = FastAPI(title="ContaFlow AI API")

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "El backend de ContaFlow AI está funcionando"}