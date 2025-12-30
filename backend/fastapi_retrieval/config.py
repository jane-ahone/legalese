# config.py
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
PYTHON_SERVICE_PORT = int(os.getenv("PYTHON_SERVICE_PORT", 8001))
BGE_MODEL = os.getenv("BGE_MODEL", "BAAI/bge-base-en-v1.5")
RERANKER_MODEL = os.getenv("RERANKER_MODEL", "cross-encoder/ms-marco-MiniLM-L-6-v2")
DATA_PATH = os.getenv("DATA_PATH", "./chunks_optimized (1).jsonl")
CHROMA_DATA_PATH = os.getenv("CHROMA_DATA_PATH", "./chroma_data")
