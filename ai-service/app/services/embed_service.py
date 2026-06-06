import ollama

def generate_query_embedding(query: str):
    response = ollama.embeddings(
        model="nomic-embed-text",
        prompt= query
    )

    return response["embedding"]