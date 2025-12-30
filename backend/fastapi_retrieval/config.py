# config.py
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

# Get the base directory of the fastapi_retrieval module
BASE_DIR = Path(__file__).resolve().parent

DATABASE_URL = os.getenv("DATABASE_URL")
PYTHON_SERVICE_PORT = int(os.getenv("PYTHON_SERVICE_PORT", 8001))
BGE_MODEL = os.getenv("BGE_MODEL", "BAAI/bge-base-en-v1.5")
RERANKER_MODEL = os.getenv("RERANKER_MODEL", "cross-encoder/ms-marco-MiniLM-L-6-v2")
DATA_PATH = os.getenv("DATA_PATH", "./chunks_optimized (1).jsonl")
CHROMA_DATA_PATH = os.getenv("CHROMA_DATA_PATH", "./chroma_data")
DATA_PATH = os.getenv("DATA_PATH", str(BASE_DIR / "chunks_optimized (1).jsonl"))
TEST_QUERIES_CSV_PATH = os.getenv("TEST_QUERIES_CSV_PATH", str(BASE_DIR / "tests" / "test_queries.csv"))
