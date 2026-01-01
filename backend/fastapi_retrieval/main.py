import logging
import time
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException

from .config import BGE_MODEL, DATA_PATH, RERANKER_MODEL
from .models.section import SearchRequest, SearchResponse, SearchResult, Section
from .pipeline.tri_retrieval import TriRetriever
from .retrievers.bge_retriever import BGERetriever
from .retrievers.bm25_retriever import BM25Retriever
from .retrievers.reranker import Reranker
from .services.data_loader import load_sections_from_jsonl

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global state (loaded on startup)
sections: list[Section] | None = None
bm25_retriever: BM25Retriever | None = None
bge_retriever: BGERetriever | None = None
reranker: Reranker | None = None
tri_retriever: TriRetriever | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize all models and retrievers on startup."""
    global sections, bm25_retriever, bge_retriever, reranker, tri_retriever

    print("\n Starting Legalese Retrieval Service...\n")

    try:
        # load sections
        sections = load_sections_from_jsonl(DATA_PATH)
        print(f"Loaded {len(sections)} sections from data.")

        # initialize retrievers and reranker
        print("Initializing BM25 Retriever...")
        bm25_retriever = BM25Retriever(sections)

        print(f"Initializing BGE Retriever with model: {BGE_MODEL}...")
        bge_retriever = BGERetriever(sections, model_name=BGE_MODEL)

        print(f"Initializing Reranker with model: {RERANKER_MODEL}...")
        reranker = Reranker(model_name=RERANKER_MODEL)

        tri_retriever = TriRetriever(bm25_retriever, bge_retriever, reranker)

        print("All models and retrievers initialized successfully.")

    except Exception as e:
        print(f"Error during startup initialization: {e}")
        raise

    yield
    print("Powerrrrr offfff.......")


app = FastAPI(title="Legalese Retrieval API", lifespan=lifespan)


@app.get("/")
async def root():
    """Health check and service info"""
    return {
        "service": "Legalese Retrieval API",
        "status": "running",
        "sections_loaded": len(sections) if sections else 0,
        "models": {"embedding": BGE_MODEL, "reranker": RERANKER_MODEL},
    }


@app.get("/health")
async def health():
    """Simple Health Cehck"""
    return {"status": "healthy"}


@app.post("/search", response_model=SearchResponse)
async def search(request: SearchRequest):
    """
    Three-stage retrieval search endpoint.
    1. Hybrid retrieval (BM25 + BGE)
    2. Cross-encoder reranking
    3. Return top_k results
    """
    if not request.q.strip():
        raise HTTPException(status_code=400, detail="Query string cannot be empty.")

    if tri_retriever is None:
        raise HTTPException(status_code=503, detail="Service not initialized")

    start_time = time.time()

    try:
        # Run tri-retrieval pipeline
        candidates = tri_retriever.search(
            query=request.q,
            alpha=request.alpha,
            top_k=request.top_k,
            num_candidates=request.num_candidates,
        )

        # Format results
        results = [
            SearchResult(
                section_num=section.section_num,
                title=section.title,
                text=section.original_text,
                score=float(score),
                rank=i + 1,
            )
            for i, (section, score) in enumerate(candidates)
        ]

        elasped = time.time() - start_time
        logger.info(
            f"Query: {request.q} | Results: {len(results)} | Time: {elasped:.2f}s"
        )

        return SearchResponse(
            query=request.q,
            total_results=len(results),
            results=results,
            config={
                "alpha": request.alpha,
                "top_k": request.top_k,
                "num_candidates": request.num_candidates,
                "use_reranker": request.use_reranker,
                "response_time_ms": elasped * 1000,
            },
        )

    except Exception as e:
        logger.error(f"Error during search: {e}")
        raise HTTPException(status_code=500, detail=str(e))
