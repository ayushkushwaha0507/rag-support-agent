import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

def generate_answer(question: str, context: str):
    print("-----------------ollama call")

    prompt = f"""
You are a helpful assistant.

Answer ONLY from the provided context.

Context:
{context}

Question:
{question}

Answer:
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": "gemma3:1b",
            "prompt": prompt,
            "stream": False
        },
        timeout=300
    )

    print("Status Code:", response.status_code)
    print("Raw Response:", response.text)

    result = response.json()
    print("Parsed JSON:", result)

    if "response" in result:
        return result["response"]

    if "error" in result:
        raise Exception(result["error"])

    raise Exception(f"Unexpected Ollama response: {result}")