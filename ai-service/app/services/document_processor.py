import fitz
import ollama
import os
# import langchain_text_splitters 
# import RecursiveCharacterTextSplitter
from langchain_text_splitters import RecursiveCharacterTextSplitter

# 1. Extract PDF page-wise
def extract_text_from_pdf(filePath: str):
    doc = fitz.open(filePath)

    pages = []
    for pages_num in range(len(doc)):
        page = doc.load_page(pages_num)

        pages.append({
            "page": pages_num + 1,
            "text" : page.get_text()
        })

    doc.close()
    return pages

#2. Chunking
def create_chunks(pages):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size = 1000,
        chunk_overlap = 200
    )

    chunks = []
    chunk_number = 1

    for page in pages:
        page_chunks = splitter.split_text(page["text"])

        for c in page_chunks:
            chunks.append({
                "chunkNumber": chunk_number,
                "chunkText": c,
                "metadata":{
                    "page":page["page"]
                }
            })
            chunk_number +=1

    return chunks        

#3. Embeddings (ollama)
def generate_embeddings(chunks):
    enriched = []
    print("-----------Embedding")
    for chunk in chunks:
        res = ollama.embeddings(
            model="nomic-embed-text",
            prompt=chunk["chunkText"]
        )

        enriched.append({
            "chunkNumber":chunk["chunkNumber"],
            "chunkText": chunk["chunkText"],
            "embedding": res["embedding"],
            "metadata": chunk["metadata"]
        })
    print("---------------Embedding",enriched)
    return enriched

#4. Full PIPELINE

def process_document(filePath: str):
    
    if not os.path.exists(filePath):
        raise Exception(
            f"PDF file not found: {filePath}"
        )

    pages = extract_text_from_pdf(filePath)

    chunks = create_chunks(pages)

    chunks_with_embeddings = generate_embeddings(chunks)

    return {
        "totalChunks": len(chunks_with_embeddings),
        "chunks": chunks_with_embeddings
    }