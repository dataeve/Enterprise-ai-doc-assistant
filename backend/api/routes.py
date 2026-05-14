from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Literal

router = APIRouter()


# ---------- Request / Response models ----------

class SearchRequest(BaseModel):
    query: str
    top_k: int = 5
    product_filter: str | None = None


class SearchResult(BaseModel):
    source: str
    topic_type: str
    product: str
    version: str
    excerpt: str
    score: float


class SearchResponse(BaseModel):
    query: str
    results: list[SearchResult]


class GenerateRequest(BaseModel):
    source_text: str
    output_type: Literal["dita_concept", "dita_task", "dita_reference",
                         "dita_troubleshooting", "release_notes", "summary"]
    product: str = ""
    audience: str = "technical writer"


class GenerateResponse(BaseModel):
    output_type: str
    content: str
    warnings: list[str] = []


class IngestRequest(BaseModel):
    file_path: str
    product: str
    version: str
    topic_type: str = "concept"


class IngestResponse(BaseModel):
    chunks_indexed: int
    source: str


# ---------- Endpoints ----------

@router.post("/search", response_model=SearchResponse, tags=["search"])
async def search_docs(request: SearchRequest):
    """
    Semantic search over the indexed documentation corpus.
    Returns the most relevant chunks with source metadata.
    """
    # TODO: connect to vector store service
    return SearchResponse(
        query=request.query,
        results=[
            SearchResult(
                source="sample_docs/peoplesoft_hcm_overview.xml",
                topic_type="concept",
                product="PeopleSoft HCM",
                version="9.2",
                excerpt="PeopleSoft HCM provides a unified platform for "
                        "managing human capital across the enterprise...",
                score=0.91,
            )
        ],
    )


@router.post("/generate", response_model=GenerateResponse, tags=["generate"])
async def generate_content(request: GenerateRequest):
    """
    Generate structured documentation content from source text.
    Supports DITA topic types and release note bullets.
    All output must be reviewed by a human before publishing.
    """
    if not request.source_text.strip():
        raise HTTPException(status_code=422, detail="source_text must not be empty.")

    # TODO: load prompt template, call LLM, validate XML output
    placeholder = (
        f"<!-- AI-GENERATED DRAFT — review before publishing -->\n"
        f"<!-- output_type: {request.output_type} | product: {request.product} -->\n"
        f"<p>{request.source_text[:120]}...</p>"
    )
    return GenerateResponse(
        output_type=request.output_type,
        content=placeholder,
        warnings=["This is a placeholder response. LLM integration not yet connected."],
    )


@router.post("/ingest", response_model=IngestResponse, tags=["ingest"])
async def ingest_document(request: IngestRequest):
    """
    Chunk, embed, and index an approved documentation file.
    Only synthetic or approved-corpus files should be ingested.
    """
    # TODO: implement chunking, embedding, and FAISS/Pinecone upsert
    return IngestResponse(chunks_indexed=0, source=request.file_path)


@router.get("/prompts", tags=["prompts"])
async def list_prompts():
    """List available prompt templates by name and purpose."""
    return {
        "prompts": [
            {"name": "system_prompt", "description": "Base system prompt for all requests"},
            {"name": "task_dita_concept", "description": "Generate a DITA concept topic"},
            {"name": "task_dita_task", "description": "Generate a DITA task topic"},
            {"name": "task_dita_reference", "description": "Generate a DITA reference topic"},
            {"name": "task_release_notes", "description": "Generate release note bullets from Jira text"},
        ]
    }
