# ADR 001 — Use FastAPI as the backend framework

**Date:** 2026-05-14  
**Status:** Accepted

## Context

We need an HTTP API layer that can handle LLM calls, vector search, and document ingestion. The primary users are technical writers and CI pipeline scripts; low latency and clear API docs matter.

## Decision

Use **FastAPI** (Python) as the backend framework.

## Reasons

- Automatic OpenAPI docs at `/docs` — useful for writers and integrators.
- Native async support matches streaming LLM responses.
- Python ecosystem aligns with LangChain, FAISS, and OpenAI SDK.
- Familiar to most ML and backend contributors.

## Alternatives considered

| Option | Reason not chosen |
|--------|------------------|
| Flask | No native async; less ergonomic for typed APIs |
| Node/Express | Different ecosystem from ML tooling |
| Django | Too heavy for a focused API service |

## Consequences

- Python 3.11+ required.
- Pydantic models used for all request/response validation (consistent with FastAPI defaults).
