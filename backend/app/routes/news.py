from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import or_
from typing import List, Optional

from app.core.database import get_db
from app.models.news import NewsItem
from app.services.rss import RSSService
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class NewsOut(BaseModel):
    title: str
    url: str
    source: str
    summary: str
    published_at: datetime
    sentiment_score: str | None = None
    sentiment_label: str | None = None
    
    class Config:
        from_attributes = True

from app.services.sentiment_analysis import SentimentService

@router.post("/fetch", status_code=201)
async def fetch_news(db: AsyncSession = Depends(get_db)):
    count = await RSSService.fetch_and_store_news(db)
    return {"message": f"Fetched and stored {count} new articles"}

@router.get("/", response_model=List[NewsOut])
async def get_news(
    skip: int = 0, 
    limit: int = 50, 
    sentiment: Optional[str] = None,
    source: Optional[str] = None,
    tickers: Optional[str] = Query(None, description="Comma separated list of tickers"),
    db: AsyncSession = Depends(get_db)
):
    query = select(NewsItem).order_by(NewsItem.published_at.desc())
    
    if sentiment:
        # Case insensitive match for sentiment label
        query = query.where(NewsItem.sentiment_label.ilike(sentiment))
        
    if source:
        # Support multiple sources (comma separated)
        source_list = [s.strip() for s in source.split(",") if s.strip()]
        if source_list:
            # Create OR conditions for sources (case insensitive)
            source_conditions = [NewsItem.source.ilike(s) for s in source_list]
            query = query.where(or_(*source_conditions))
        
    if tickers:
        ticker_list = [t.strip() for t in tickers.split(",") if t.strip()]
        if ticker_list:
            # Create OR conditions for each ticker in title or summary
            conditions = []
            for t in ticker_list:
                conditions.append(NewsItem.title.ilike(f"%{t}%"))
                conditions.append(NewsItem.summary.ilike(f"%{t}%"))
            query = query.where(or_(*conditions))

    query = query.offset(skip).limit(limit)
    result = await db.execute(query)
    return result.scalars().all()
