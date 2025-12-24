from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.vector_store import VectorStore
from typing import List, Dict, Any, Optional

router = APIRouter()

class RAGQuery(BaseModel):
    query: str
    limit: int = 5

class RAGResponse(BaseModel):
    query: str
    results: List[Dict[str, Any]]
    answer: Optional[str] = None

@router.post("/query", response_model=RAGResponse)
async def query_rag(rag_query: RAGQuery):
    try:
        # Fetch more results than needed to allow for client-side sorting/filtering if needed
        # But here we want to prioritize relevance AND recency.
        # ChromaDB doesn't support complex ranking out of the box easily without custom implementation.
        # We will fetch top 20 relevant, then sort by date descending to show "Relevant Recent" news.
        results = VectorStore.query(rag_query.query, n_results=20)
        
        formatted_results = []
        if results['documents']:
            for i, doc in enumerate(results['documents'][0]):
                metadata = results['metadatas'][0][i]
                formatted_results.append({
                    "content": doc,
                    "metadata": metadata,
                    "timestamp": metadata.get("timestamp", 0)
                })
        
        # Sort by timestamp desc
        formatted_results.sort(key=lambda x: x['timestamp'], reverse=True)
        
        # Return top 'limit' after sorting by date (this implies "Recent news about X")
        formatted_results = formatted_results[:rag_query.limit]
        
        # Generate Answer using LLM
        from app.services.llm import LLMService
        answer = await LLMService.generate_answer(rag_query.query, formatted_results)
        
        return {
            "query": rag_query.query,
            "results": formatted_results,
            "answer": answer
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
