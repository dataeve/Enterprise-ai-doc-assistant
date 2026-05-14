# Enterprise AI Documentation Assistant

An AI-powered assistant that helps technical writers, engineers, and product teams search, generate, and maintain enterprise documentation—with first-class support for **DITA XML**, **PeopleSoft HCM/CRM** docs, telecom content, and structured authoring workflows.

Built to work with **Cursor**, **Windsurf**, and **GitHub Copilot** as IDE-level assistants, and with an optional backend API for team-wide or CI pipeline use.

---

## Features

- **Semantic search** across DITA topics, release notes, and reference content
- **Natural language Q&A** grounded in your approved documentation corpus
- **AI-assisted authoring**: DITA topic generation, release-note bullets from Jira, style enforcement
- **Structured output**: responses formatted as DITA XML fragments, Markdown, or plain text
- **Role-based access**: writers, reviewers, and admins see different capabilities
- **Audit trail**: all AI-generated content is logged for review before publishing

---

## Repository layout

```
enterprise-ai-doc-assistant/
├── backend/            # Python FastAPI service (search, generation, ingestion)
├── data/
│   ├── schemas/        # JSON schemas for document and API models
│   └── sample_docs/    # Synthetic DITA/Markdown examples (no real customer data)
├── docs/
│   ├── architecture.md # System design and component overview
│   └── decisions/      # Architecture decision records (ADRs)
├── frontend/           # Lightweight web UI (HTML/CSS/JS or React shell)
├── prompts/            # Versioned system and task prompts
├── rules/              # Style rules, terminology, DITA constraints (YAML)
└── .github/            # PR template, issue templates
```

---

## Quick start (local)

### Prerequisites

- Python 3.11+
- Node.js 20+ (frontend only)
- An OpenAI or Azure OpenAI API key

### 1. Clone and set up environment

```bash
git clone https://github.com/<your-org>/enterprise-ai-doc-assistant.git
cd enterprise-ai-doc-assistant
cp backend/.env.example backend/.env
# Edit backend/.env and add your API key
```

### 2. Install backend dependencies

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
```

### 3. Start the API server

```bash
uvicorn main:app --reload --port 8000
```

API docs available at `http://localhost:8000/docs`.

### 4. Open the frontend

Open `frontend/index.html` directly in a browser, or serve with:

```bash
cd frontend
npx serve .
```

---

## Security rules (read before contributing)

- **Never commit** real customer documentation, unreleased product content, or API keys.
- All examples in `data/sample_docs/` must be **synthetic**.
- API keys go in `.env` only — `.env` is in `.gitignore`.
- All AI-generated output must be reviewed by a human before publishing.

---

## Using with Cursor / Windsurf

The `prompts/` and `rules/` folders are designed to be referenced as **project rules** in Cursor and Windsurf:

1. In Cursor: add `prompts/system_prompt.md` and `rules/style_rules.yaml` as context files.
2. In Windsurf: point the project rules at the `rules/` directory.
3. Use task-specific prompts in `prompts/` as starting templates.

---

## Roadmap

- [ ] DITA topic validator (pre-commit hook)
- [ ] Jira-to-release-notes pipeline
- [ ] RAG index over approved doc corpus
- [ ] oXygen plugin integration
- [ ] Multi-language output (localization hints)

---

## Contributing

1. Branch from `main` (e.g. `feat/add-release-notes-prompt`).
2. Follow the PR checklist in `.github/PULL_REQUEST_TEMPLATE.md`.
3. Prompt changes require a before/after example in `data/sample_docs/`.

---

## License

MIT — see `LICENSE`. **Excludes** any customer or employer-proprietary content. Do not add proprietary content to this repository.
