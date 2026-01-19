import requests
import json
import os

# Configuration
OLLAMA_API_URL = os.getenv("OLLAMA_API_URL", "http://localhost:11434/api/generate")
MODEL_NAME = "qwen3:14b"

SYSTEM_PROMPT_PATH = os.path.join(os.path.dirname(__file__), "../SYSTEM LOGIC/system_prompt.txt")

def get_system_prompt():
    try:
        with open(SYSTEM_PROMPT_PATH, "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are a helpful AI assistant."

def generate_website_code(user_prompt: str) -> str:
    system_prompt = get_system_prompt()
    
    full_prompt = f"{system_prompt}\n\nUSER REQUEST: {user_prompt}\n\nOUTPUT:"
    
    payload = {
        "model": MODEL_NAME,
        "prompt": full_prompt,
        "stream": False,
        "options": {
            "temperature": 0.7,
            "num_ctx": 4096
        }
    }
    
    try:
        print(f"DEBUG: Attempting to connect to Ollama at {OLLAMA_API_URL}")
        print(f"DEBUG: Model selected: {MODEL_NAME}")
        response = requests.post(OLLAMA_API_URL, json=payload)
        response.raise_for_status()
        data = response.json()
        print("DEBUG: Successfully received response from Ollama")
        response_content = data.get("response", "")
        print(f"DEBUG: Response length: {len(response_content)}")
        print(f"DEBUG: Response preview: {response_content[:100]}...")
        return response_content
    except requests.exceptions.RequestException as e:
        print(f"DEBUG: Error calling LLM: {e}")
        return f"Error generation website: {str(e)}"
