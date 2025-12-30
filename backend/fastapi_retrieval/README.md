# Python Legal Search Service

A three-stage retrieval system for legal document search combining BM25 lexical matching, BGE semantic embeddings, and cross-encoder reranking.

## Architecture

```
Query
  |
  v
Stage 1: Hybrid Retrieval
  ├─ BM25 (keyword matching)
  ├─ BGE (semantic embeddings via ChromaDB)
  └─ Alpha-weighted score fusion
  |
  v (50 candidates)
Stage 2: Cross-Encoder Reranking
  └─ Deep relevance scoring
  |
  v (top 10 results)
Stage 3: Return ranked results
```

## Prerequisites

- Python 3.11+
- [uv](https://github.com/astral-sh/uv) package manager

## Installation

```bash
cd legalese/backend/fastapi_retrieval

# Install dependencies
uv pip install -e .
```

## Configuration

Environment variables are configured in `.env`:

```env
DATABASE_URL=
PYTHON_SERVICE_PORT=8001
BGE_MODEL=intfloat/e5-large-v2
RERANKER_MODEL=BAAI/bge-reranker-base
CHROMA_DATA_PATH=./chroma_data
```

The service is pre-configured to use `chunks_optimized (1).jsonl` for data loading.

## Running the Service

```bash
python -m fastapi_retrieval.main
```

Or with uvicorn directly:

```bash
uvicorn fastapi_retrieval.main:app --reload --port 8001
```

The service will start on `http://localhost:8001`

**Startup sequence:**
1. Load sections from JSONL (~1-2s)
2. Build BM25 index (~1-2s)
3. Initialize BGE embeddings with ChromaDB (~10-15s)
4. Load cross-encoder reranker (~2-3s)
5. Total startup time: ~20-30s

## API Reference

### Base URL
```
http://localhost:8001
```

### Endpoints

#### GET `/`
Service status and configuration info.

**Response:**
```json
{
  "service": "Python Legal Search Service",
  "status": "running",
  "sections_loaded": 426,
  "models": {
    "embedding": "BAAI/bge-base-en-v1",
    "reranker": "cross-encoder/ms-marco-MiniLM-L-6-v2"
  }
}
```

#### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "status": "healthy"
}
```

#### POST `/search`
Execute full three-stage retrieval pipeline.

**Request Body:**
```typescript
{
  q: string;              // Search query (required)
  alpha?: number;         // Semantic weight [0-1], default: 0.75
  top_k?: number;         // Final results count, default: 10
  use_reranker?: boolean; // Enable reranking, default: true
  num_candidates?: number;// Pre-rerank candidates, default: 50
}
```

**Response:**
```typescript
{
  query: string;
  total_results: number;
  results: Array<{
    section_num: string;
    title: string;
    description: string | null;
    score: number;
    rank: number;
  }>;
  config: {
    alpha: number;
    top_k: number;
    use_reranker: boolean;
    response_time_ms: number;
  };
}
```

**Example:**
```bash
curl -X POST http://localhost:8001/search \
  -H "Content-Type: application/json" \
  -d '{
    "q": "self defense",
    "alpha": 0.75,
    "top_k": 5
  }'
```

#### POST `/rerank-only`
Rerank pre-retrieved sections. Useful for integration with external retrieval systems.

**Query Parameters:**
- `query` (string): Search query
- `section_ids` (string[]): Section IDs to rerank
- `top_k` (number): Number of results to return

**Response:**
```typescript
{
  query: string;
  reranked_ids: string[];
  scores: number[];
}
```

## Interactive Documentation

FastAPI provides automatic interactive API documentation:

- Swagger UI: `http://localhost:8001/docs`
- ReDoc: `http://localhost:8001/redoc`

## Performance Characteristics

### Latency
- BM25 retrieval: ~5-10ms
- BGE semantic search: ~1-2ms
- Cross-encoder reranking (50 candidates): ~100-200ms
- **Total query latency:** ~120-220ms

### Memory
- BGE model: ~500MB
- Reranker model: ~1GB
- ChromaDB embeddings: ~650KB
- BM25 index: ~5MB
- **Total:** ~1.5-2GB

## Parameter Tuning

### Alpha (Semantic Weight)

Controls the balance between lexical and semantic search:

| Value | Behavior | Use Case |
|-------|----------|----------|
| 0.0 | Pure BM25 | Exact keyword matches (e.g., "Article 84") |
| 0.5 | Balanced | General queries |
| 0.75 | Semantic-focused (default) | Conceptual queries |
| 1.0 | Pure semantic | Natural language questions |

### Candidate Count

- `num_candidates`: Number of results retrieved before reranking
- Higher values improve recall but increase latency
- Recommended: 5x your `top_k` value

## Project Structure

```
fastapi_retrieval/
├── main.py                 # FastAPI application
├── config.py               # Configuration loader
├── models/
│   └── section.py         # Pydantic data models
├── retrievers/
│   ├── bm25_retriever.py  # BM25 lexical search
│   ├── bge_retriever.py   # Semantic embeddings
│   └── reranker.py        # Cross-encoder reranking
├── pipeline/
│   ├── hybrid_search.py   # Score fusion logic
│   └── tri_retrieval.py   # Pipeline orchestration
└── services/
    └── data_loader.py     # JSONL data loading
```

## Troubleshooting

### ModuleNotFoundError
```bash
uv pip install -e .
```

### NLTK punkt not found
```bash
python -c "import nltk; nltk.download('punkt_tab')"
```

### ChromaDB persistence issues
Reset the vector database:
```bash
rm -rf ./chroma_data
python -m fastapi_retrieval.main
```

### Port already in use
Change `PYTHON_SERVICE_PORT` in `.env` or:
```bash
uvicorn fastapi_retrieval.main:app --port 8002
```

## Development

### Running Tests
```bash
python -m pytest tests/
```

### Code Quality
```bash
ruff check .
ruff format .
```

### Type Checking
```bash
pyright
```

## Integration Patterns

### Pattern 1: Standalone Service
Frontend calls Python service directly for all search operations.

### Pattern 2: Reranker-as-Service
TypeScript backend performs initial retrieval, delegates reranking to Python via `/rerank-only`.

### Pattern 3: A/B Testing
Run both TypeScript and Python services in parallel, compare results.

## Technical Details

### Models

- **BGE Embeddings:** `intfloat/e5-large-v2` (1024-dimensional)
- **Reranker:** `BAAI/bge-reranker-base` (cross-encoder)
- **Vector Store:** ChromaDB with HNSW indexing (cosine similarity)

### Search Strategy

1. **Hybrid Retrieval:** Combines BM25 term-matching with dense vector search
2. **Score Normalization:** Min-max normalization before fusion
3. **Reranking:** Cross-encoder provides query-document interaction modeling

## References

- [BGE Embeddings](https://github.com/FlagOpen/FlagEmbedding)
- [Sentence Transformers](https://www.sbert.net/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [ChromaDB](https://www.trychroma.com/)
