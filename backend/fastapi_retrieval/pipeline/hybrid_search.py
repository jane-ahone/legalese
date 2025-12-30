"""Hybrid Retriever combining BM25 and BGE semantic search."""

import numpy as np

from ..models.section import Section
from ..retrievers.bge_retriever import BGERetriever
from ..retrievers.bm25_retriever import BM25Retriever


class HybridRetriever:
    def __init__(self, bm25_retriever: BM25Retriever, bge_retriever: BGERetriever):
        self.bm25 = bm25_retriever
        self.bge = bge_retriever

        self.section_map = {
            f"{s.chapter}_{s.id}_{s.chunk_index}": s for s in self.bge.sections
        }

    def _normalize_scores(self, scores: list[float]) -> np.ndarray:
        """Normalize scores to [0, 1] range"""
        scores_arr = np.array(scores)
        if len(scores_arr) == 0 or scores_arr.max() == scores_arr.min():
            return scores_arr
        return (scores_arr - scores_arr.min()) / (scores_arr.max() - scores_arr.min())

    def search(
        self, query: str, alpha: float = 0.75, top_k=10
    ) -> list[tuple[Section, float]]:
        """
        Hybrid search combining BM25 (keyword-based) and BGE (semantic).

        Args:
            query: Search query string
            alpha: Weight for semantic search (0=pure BM25, 1=pure BGE).
            top_k: Number of results to return

        Returns:
            List of (section, combined_score) tuples, sorted by score descending
        """
        # Retrieve candidates from both retrievers with buffer
        bm25_results = self.bm25.search(query, top_k)
        bge_results = self.bge.retrieve(query, k_results=top_k)

        bm25_scores = {
            f"{section.chapter}_{section.id}_{section.chunk_index}": score
            for section, score in bm25_results
        }
        bge_scores = {result["id"]: 1.0 - result["distance"] for result in bge_results}

        # Get all unique section IDs
        all_sect_ids = set(bm25_scores.keys()) | set(bge_scores.keys())

        if not all_sect_ids:
            return []

        # Normalize scores
        bm25_vals = [bm25_scores.get(sid, 0) for sid in all_sect_ids]
        bge_vals = [bge_scores.get(sid, 0) for sid in all_sect_ids]

        norm_bm25 = dict(zip(all_sect_ids, self._normalize_scores(bm25_vals)))
        norm_bge = dict(zip(all_sect_ids, self._normalize_scores(bge_vals)))

        # Compute weighted combined scores
        combined_scores = {
            sid: (alpha * norm_bge[sid] + (1 - alpha) * norm_bm25[sid])
            for sid in all_sect_ids
        }

        # sort by combined score and get top_k
        sorted_ids = sorted(
            combined_scores.keys(), key=lambda sid: combined_scores[sid], reverse=True
        )[:top_k]

        # build final results
        results = [
            (self.section_map[sid], combined_scores[sid])
            for sid in sorted_ids
            if sid in self.section_map
        ]

        return results
