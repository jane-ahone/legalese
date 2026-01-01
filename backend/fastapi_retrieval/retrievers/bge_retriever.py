from __future__ import annotations

import json
from typing import Sequence, cast

import chromadb
from chromadb.api.types import Metadata
from sentence_transformers import SentenceTransformer

from ..config import CHROMA_DATA_PATH
from ..models.section import Section


class BGERetriever:
    def __init__(
        self, sections: list[Section], model_name: str = "BAAI/bge-large-en-v1.5"
    ):
        self.sections: list[Section] = sections

        # load the model
        print(f"Loading embedding model: {model_name}.....")
        self.model: SentenceTransformer = SentenceTransformer(model_name)

        # initialize chromadb client
        print("Initializing ChromaDB client....")
        self.client = chromadb.PersistentClient(path=CHROMA_DATA_PATH)
        self.collection = self.client.get_or_create_collection(
            name="penal_code_sections",
            metadata={
                "hnsw:space": "cosine"
            },  # cosine similarity for sentence transformers
        )

        # Embed and store
        self._embed_and_store_sections()

    def _embed_and_store_sections(self) -> None:
        """Embed Sections and Store Metadata with ChromaDB"""
        # Check if collection already has data
        existing_count = self.collection.count()
        if existing_count > 0:
            print(
                f"✓ Using existing embeddings ({existing_count} documents in ChromaDB)"
            )
            return

        print("Computing Embeddings and storing in ChromaDB....")
        texts = [section.text for section in self.sections]

        # Compute embeddings
        embeddings = self.model.encode(texts).tolist()

        # Prepare data for Chroma DB

        ids = [
            f"{section.chapter}_{section.id}_{section.chunk_index}"
            for section in self.sections
        ]
        metadatas: Sequence[Metadata] = [
            cast(
                Metadata,
                {
                    "section_num": section.section_num,
                    "title": section.title,
                    "level": section.level,
                    "parent_section_id": section.parent_section_id or "",
                    "is_subsection": section.is_subsection,
                    "chapter": section.chapter,
                    "chapter_title": section.chapter_title or "",
                    "chunk_index": section.chunk_index,
                    "chunk_total": section.chunk_total,
                    "source": section.source,
                    "legal_concepts": json.dumps(section.legal_concepts),
                    "referenced_sections": json.dumps(section.referenced_sections),
                },
            )
            for section in self.sections
        ]

        # Add to ChromaDB collection
        self.collection.add(
            ids=ids, embeddings=embeddings, metadatas=metadatas, documents=texts
        )

    def retrieve(self, query: str, k_results: int = 5):
        """Retrieve similar sections"""
        results = self.collection.query(
            query_embeddings=self.model.encode([query]).tolist(),
            n_results=k_results,
        )

        ids, documents, metadatas, distances = (
            results.get("ids"),
            results.get("documents"),
            results.get("metadatas"),
            results.get("distances"),
        )

        if not ids or not ids[0]:
            return []
        if documents is None or metadatas is None:
            raise ValueError(
                "Chroma query() did not return documents/metadatas; ensure they are available/returned."
            )

        return [
            {
                "id": ids[0][i],
                "text": documents[0][i],
                "metadatas": metadatas[0][i],
                "distance": distances[0][i] if distances else 0.0,
            }
            for i in range(len(ids[0]))
        ]
