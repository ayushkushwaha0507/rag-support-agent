# RAG Support Agent

A Retrieval-Augmented Generation (RAG) based AI Support Agent built using Node.js, FastAPI, PostgreSQL (pgvector), Ollama, and local LLMs.

## Features

* PDF Upload
* Automatic Text Extraction
* Intelligent Text Chunking
* Embedding Generation using Nomic Embed Text
* Vector Storage using PostgreSQL pgvector
* Semantic Search
* AI Generated Answers using Ollama + Gemma
* Node.js + FastAPI Microservice Architecture

---

## Architecture

User Question
↓
Node.js API
↓
FastAPI Embedding Service
↓
PostgreSQL pgvector Search
↓
Top Relevant Chunks
↓
Ollama (Gemma)
↓
Natural Language Answer

---

## Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript

### AI Service

* FastAPI
* PyMuPDF
* Sentence Transformers

### Database

* PostgreSQL
* pgvector

### LLM

* Ollama
* Gemma 3 1B
* Nomic Embed Text

---

## Project Structure

rag-support-agent

node-backend/

ai-service/

README.md

---

## Setup

### Node Backend

```bash
npm install
npm run dev
```

### FastAPI

```bash
python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload --port 8000
```

### Ollama

```bash
ollama pull gemma3:1b

ollama pull nomic-embed-text
```

### PostgreSQL

Install pgvector extension:

```sql
CREATE EXTENSION vector;
```

---

## API Endpoints

### Upload Document

```http
POST /upload/ai/documents
```

### Search

```http
POST /search
```

Request:

```json
{
  "query": "Who developed Java?"
}
```

Response:

```json
{
  "answer": "James Gosling developed Java."
}
```

---

## Future Enhancements

* Multi-document support
* Conversation memory
* Streaming responses
* Authentication
* Admin dashboard
* Source citations
* Docker deployment

---

## Author

Ayush Kushwaha
