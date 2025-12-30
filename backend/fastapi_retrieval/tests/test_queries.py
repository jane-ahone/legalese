"""
Test retrieval systems using BM25Retriever and BGERetriever with sample queries from a CSV file.
"""

import csv
import random as rd

from ..models.section import Section
from ..retrievers.bge_retriever import BGERetriever
from ..retrievers.bm25_retriever import BM25Retriever
from ..services.data_loader import load_sections_from_jsonl


def test_bm25():
    try:
        data: list[Section] = load_sections_from_jsonl(
            "/Users/bogningguy-robert/Desktop/legalese/legalese/chunks_optimized (1).jsonl"
        )
    except Exception as e:
        print(f"Error loading sections from JSONL file: {e}")
        return
    try:
        bm25 = BM25Retriever(data)
    except Exception as e:
        print(f"Error initializing BM25Retriever: {e}")
        return

    with open(
        "/Users/bogningguy-robert/Desktop/legalese/legalese/backend/fastapi_retrieval/tests/test_queries.csv",
        "r",
    ) as test_file:
        reader = csv.reader(test_file)
        _ = next(reader)
        queries: list[str] = [row[1] for row in rd.sample(list(reader), 10)]

    for query in queries:
        print(f"\n Query: '{query}'")
        results = bm25.search(query, top_k=5)

        for i, (section, score) in enumerate(results[:5], 1):
            print(
                f"{i}. Section {section.section_num}: {section.title[:60]}... (Score: {score:.2f})"
            )
            print(f"Text: {section.original_text}\n")


def test_bge():
    try:
        data: list[Section] = load_sections_from_jsonl(
            "/Users/bogningguy-robert/Desktop/legalese/legalese/chunks_optimized (1).jsonl"
        )
    except Exception as e:
        print(f"Error loading sections from JSONL file: {e}")
        return
    try:
        bge = BGERetriever(data)
    except Exception as e:
        print(f"Error initializing BGERetriever: {e}")
        return

    with open(
        "/Users/bogningguy-robert/Desktop/legalese/legalese/backend/fastapi_retrieval/tests/test_queries.csv",
        "r",
    ) as test_file:
        reader = csv.reader(test_file)
        _ = next(reader)
        queries: list[str] = [row[1] for row in rd.sample(list(reader), 10)]

        for query in queries:
            print(f"\n Query: '{query}'")
            results = bge.retrieve(query, k_results=5)

            for i, result in enumerate(results, 1):
                print(
                    f"{i}. Section {result['metadatas']['section_num']}: {result['metadatas']['title'][:100]}... "
                )
                print(f"Text: {result['text']}\n")


if __name__ == "__main__":
    test_bge()
