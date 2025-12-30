from __future__ import annotations

import nltk
import numpy as np
from nltk.tokenize import word_tokenize
from rank_bm25 import BM25Okapi

from ..models.section import Section

nltk.download("punkt_tab")


class BM25Retriever:
    def __init__(self, sections: list[Section]):
        """Initialize the BM25Retriever"""
        self.sections: list[Section] = sections

        # Tokenize all docs
        print("Tokenizing documents for BM25...")
        self.tokenized_corpus: list[list[str]] = [
            self._tokenize(section.text) for section in sections
        ]

        # Build BM25 index
        print("Building BM25 index...")
        self.bm25: BM25Okapi = BM25Okapi(self.tokenized_corpus)
        print(f"BM25 index build with {len(sections)} documents")

    def _tokenize(self, text: str) -> list[str]:
        """Tokenize and normalize text"""
        return [token.lower() for token in word_tokenize(text) if token.isalnum()]

    def search(self, query: str, top_k: int = 10) -> list[tuple[Section, float]]:
        """Search the BM25 index for the top k sections"""
        tokenized_query: list[str] = self._tokenize(query)
        scores: np.ndarray[tuple[int], np.dtype[np.float64]] = self.bm25.get_scores(
            tokenized_query
        )
        # Get top_k indices
        top_indices = np.argsort(scores)[::-1][:top_k]
        results: list[tuple[Section, float]] = [
            (self.sections[int(idx)], float(scores[int(idx)])) for idx in top_indices
        ]
        return results
