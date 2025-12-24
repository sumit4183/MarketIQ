from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from typing import List, Dict
from datetime import datetime, timedelta
import random

router = APIRouter()

@router.get("/{symbol}")
async def get_sentiment(symbol: str):
    # Mock data for now
    symbol = symbol.upper()
    
    # Simulate some randomness but keep it consistent for demo
    base_score = 0.0
    if symbol in ['AAPL', 'MSFT', 'GOOGL']:
        base_score = 0.6
    elif symbol in ['TSLA', 'META']:
        base_score = -0.2
        
    # Generate mock timeseries
    history = []
    now = datetime.now()
    for i in range(7):
        date = now - timedelta(days=i)
        score = base_score + random.uniform(-0.2, 0.2)
        history.append({
            "date": date.strftime("%Y-%m-%d"),
            "score": round(max(-1, min(1, score)), 2),
            "magnitude": round(random.uniform(0, 1), 2)
        })
        
    return {
        "symbol": symbol,
        "current_score": round(base_score, 2),
        "sentiment_label": "Positive" if base_score > 0 else "Negative" if base_score < 0 else "Neutral",
        "history": history,
        "top_sources": [
            {"title": f"{symbol} reports strong earnings", "url": "https://example.com/news1", "sentiment": "Positive"},
            {"title": f"Analyst downgrades {symbol}", "url": "https://example.com/news2", "sentiment": "Negative"}
        ]
    }

@router.get("/snapshots/daily")
async def get_sentiment_snapshots(db: AsyncSession = Depends(get_db)):
    from app.models.sentiment import SentimentSnapshot
    from sqlalchemy import select
    
    result = await db.execute(select(SentimentSnapshot).order_by(SentimentSnapshot.date.desc()).limit(30))
    snapshots = result.scalars().all()
    return snapshots
