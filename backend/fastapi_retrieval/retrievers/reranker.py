
from sentence_transformers import CrossEncoder

from ..models.section import Section


class Reranker:
    def __init__(self, model_name: str = "cross-encoder/ms-marco-MiniLM-L6-v2"):
        """Initialize the Reranker with a CrossEncoder model"""
        print(f"Loading reranker model: {model_name}.....")
        self.model = CrossEncoder(model_name)
        print("✓ Reranker model loaded successfully.")

    def rerank(
        self, query: str, candidates: list[tuple[Section, float]], top_k: int = 10
    ) -> list[tuple[Section, float]]:
        """
        Rerank candidate sections based on relevance to the query.

        Args:
            query: The search query string.
            candidates: List of (Section,  score) from hybrid search.
            top_k: Number of results to return

        Returns:
            Reranked list of (Section, score) tuples.
        """
        if not candidates:
            return []

        sections = [section for section, _ in candidates]

        # create query-document pairs
        pairs = [(query, section.text) for section in sections]

        # get reranker scores
        rerank_scores = (self.model).predict(pairs)

        # Combine sections with new scores
        reranked = list(zip(sections, rerank_scores))
        reranked.sort(key=lambda x: x[1], reverse=True)

        return reranked[:top_k]
