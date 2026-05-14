# Architecture — Enterprise AI Documentation Assistant

## Overview

The system has four layers: a **frontend** for writer interaction, a **FastAPI backend** for orchestration, an **AI / LLM layer** for generation and search, and a **data layer** for approved corpora and indexes.

```
┌─────────────────────────────────────────────┐
│              Writer / User                  │
│   Browser UI  │  Cursor/Windsurf rules       │
└──────────────┬──────────────────────────────┘
               │ HTTP / WebSocket
┌──────────────▼──────────────────────────────┐
│           FastAPI Backend                   │
│  /search  /generate  /ingest  /validate     │
└──────┬──────────────────────┬───────────────┘
       │                      │
┌──────▼──────┐       ┌───────▼───────────────┐
│  LLM Layer  │       │    Vector Store        │
│  OpenAI /   │       │  FAISS (local) or      │
│  Azure OAI  │       │  Pinecone (cloud)       │
└─────────────┘       └───────────────────────┘
                               │
                      ┌────────▼───────────────┐
                      │    Data Layer           │
                      │  Approved DITA/Markdown │
                      │  corpora + metadata     │
                      └────────────────────────┘
```

---

## Components

### Frontend (`frontend/`)

- Lightweight HTML/CSS/JS interface (no build step for local use).
- Input: free-text questions or pasted source content.
- Output: AI-generated DITA fragments, Q&A answers, or release note bullets.
- Future: React SPA with authentication for team deployment.

### Backend (`backend/`)

| Module | Responsibility |
|--------|---------------|
| `main.py` | FastAPI app entry point, CORS, middleware |
| `api/routes.py` | Endpoint definitions: search, generate, ingest, validate |
| `services/search.py` | Semantic search against vector store |
| `services/generate.py` | Prompt assembly, LLM call, output parsing |
| `services/ingest.py` | Chunking, embedding, and indexing approved documents |
| `config.py` | Environment-driven configuration (API keys, model names, index paths) |

### LLM Layer

- **Model:** OpenAI `gpt-4o` or Azure OpenAI equivalent (configurable in `.env`).
- **Prompts:** versioned in `prompts/`; system prompt loaded at startup, task prompts selected per request type.
- **Guardrails:** output is validated for DITA well-formedness before returning to client.

### Vector Store

- **Local (default):** FAISS index stored outside Git (see `.gitignore`).
- **Cloud option:** Pinecone — connection string in `.env`.
- **Metadata per chunk:** source file, topic type, product, version, last-updated.

### Data Layer

- `data/sample_docs/` — synthetic examples only (no real customer content).
- `data/schemas/` — JSON Schema for document metadata and API request/response models.
- Real corpora stored separately (network share or S3 / Azure Blob) and indexed at startup.

---

## Data flow — question answering

1. User submits question via UI or API.
2. Backend embeds the question and queries the vector store.
3. Top-k relevant chunks retrieved with metadata.
4. Chunks + question assembled into a prompt (see `prompts/system_prompt.md`).
5. LLM returns an answer grounded in retrieved content.
6. Response returned to client; raw LLM output logged for audit.

## Data flow — DITA topic generation

1. Writer provides source text (notes, Jira ticket, meeting extract).
2. Backend selects the appropriate task prompt (concept / task / reference / troubleshooting).
3. LLM returns a DITA XML fragment.
4. Backend validates XML well-formedness; flags schema violations.
5. Writer reviews, edits, and commits the topic in oXygen or Cursor.

---

## Security considerations

- API keys in environment variables only; never in code or Git.
- No real customer documentation in this repository.
- All AI output is treated as a **draft**: human review required before publishing.
- Role-based access planned (admin, writer, reviewer) via JWT middleware.

---

## Deployment options

| Option | When to use |
|--------|-------------|
| Local (`.venv` + FAISS) | Individual writer, no shared data |
| Docker Compose | Small team, shared backend + local vector store |
| Azure / AWS | Org-wide; use Azure OpenAI + Pinecone or Azure AI Search |

---

## Technology choices

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Backend framework | FastAPI | Async, auto-docs, easy to test |
| LLM provider | OpenAI / Azure OAI | Quality, enterprise data agreements |
| Vector store | FAISS → Pinecone | Free local start; scale to cloud |
| Structured authoring | DITA XML | Matches enterprise TC standard |
| Prompt versioning | Files in `prompts/` | Git-tracked, reviewable, rollback-safe |

See `docs/decisions/` for individual Architecture Decision Records.
