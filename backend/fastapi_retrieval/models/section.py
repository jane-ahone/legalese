from pydantic import BaseModel, Field


class Section(BaseModel):
    """Section model for the database"""
    # Core ids
    id: str
    section_num: str 
    title: str

    # Hierarchy
    level: int # 0 for main sects, 1 for subsects
    parent_section_id: str | None = None
    is_subsection: bool

    chapter: str = Field(default="")
    chapter_title: str | None = Field(default=None)

    chunk_index: int
    chunk_total: int

    text: str # padded with chapter context
    original_text: str # original text from excel sheet

    source: str
    legal_concepts: list[str]
    referenced_sections: list[str]

class SearchRequest(BaseModel):
    q: str
    alpha: float = 0.75
    top_k: int = 10
    use_reranker: bool = True
    num_candidates: int = 25
    
class SearchResult(BaseModel):
    section_num: str
    title: str
    text: str 
    score: float
    rank: int
    
class SearchResponse(BaseModel):
    query: str
    total_results: int
    results: list[SearchResult]
    config: dict
