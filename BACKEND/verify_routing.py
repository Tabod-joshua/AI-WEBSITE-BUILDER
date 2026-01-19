import requests
import time

print("--- STARTING ROUTING TEST ---")
print("1. Sending request to Backend (http://localhost:8000)...")

try:
    response = requests.post(
        "http://localhost:8000/api/generate", 
        json={"prompt": "test routing"},
        timeout=300
    )
    if response.status_code == 200:
        print("2. Backend received request and responded successfully.")
        print(f"3. Response snippet: {str(response.json())[:100]}...")
    else:
        print(f"2. Backend returned error: {response.status_code}")
        print(response.text)

except Exception as e:
    print(f"CRITICAL ERROR: Could not talk to backend: {e}")

print("--- TEST COMPLETE ---")
