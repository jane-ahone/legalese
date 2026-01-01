import json
from ..models.section import Section
from pathlib import Path

def verify_file(filepath: str) -> Path:
    """Verify the file exists and is a JSON file"""
    path: Path = Path(filepath).resolve()
    if not path.exists():
        raise FileNotFoundError(f"File not found: {filepath}")
    if not path.is_file():
        raise FileNotFoundError(f"File is not a file: {filepath}")
    if not path.suffix == ".jsonl":
        raise FileNotFoundError(f"File is not a JSONL file: {filepath}")
    return path


def load_sections_from_jsonl(filepath: str) -> list[Section]:
    """Load sections from a JSON file"""
    path: Path = verify_file(filepath)
    try:
        with path.open("r", encoding="utf-8") as file:
            data: list[Section] = [Section(**json.loads(line)) for line in file]  # pyright: ignore[reportAny]
        return data
    except Exception as e:
        raise ValueError(f"Error loading sections from JSONL file: {e}") from e