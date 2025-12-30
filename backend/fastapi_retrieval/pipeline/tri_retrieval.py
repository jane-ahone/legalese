from ..models.section import Section
from ..pipeline.hybrid_search import HybridRetriever
from ..retrievers.bge_retriever import BGERetriever
from ..retrievers.bm25_retriever import BM25Retriever
from ..retrievers.reranker import Reranker


class TriRetriever:
    """Three-stage retrieval pipeline combining BM25, BGE, and Reranking."""

    def __init__(
        self,
        bm25_retriever: BM25Retriever,
        bge_retriever: BGERetriever,
        reranker: Reranker,
    ):
        self.hybrid_retriever = HybridRetriever(bm25_retriever, bge_retriever)
        self.reranker = reranker

    def search(
        self,
        query: str,
        alpha: float = 0.75,
        top_k: int = 5,
        num_candidates: int | None = None,
    ) -> list[tuple[Section, float]]:
        """
        Complete three-stage retrieval pipeline

        Args:
           query: Search query
           alpha: Weight for semantic search in hybrid stage
           top_k: Final number of results to return
           num_candidates: Number of candidates to retrieve in hybrid stage (defaults to top_k * 2)

        Returns:
            List of (Section, score) tuples
        """
        # Stage 1: Hybrid retrieval
        candidate_count = num_candidates if num_candidates is not None else top_k * 2
        candidates = self.hybrid_retriever.search(query, alpha=alpha, top_k=candidate_count)

        # Stage 2: Reranking
        if self.reranker and candidates:
            results = self.reranker.rerank(query, candidates, top_k=top_k)
        else:
            results = candidates[:top_k]

        return results
