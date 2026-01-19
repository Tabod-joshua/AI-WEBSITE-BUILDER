from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PromptRequest(BaseModel):
    prompt: str

@app.get("/")
async def root():
    return {"message": "AI Website Builder API"}

from llm_service import generate_website_code

@app.post("/api/generate")
async def generate_website(request: PromptRequest):
    try:
        generated_code = generate_website_code(request.prompt)
        # Simple extraction logic (can be improved)
        return {
            "html": generated_code, 
            "css": "", # CSS should be embedded in HTML by the LLM as per system prompt 
            "raw": generated_code
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
