from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from typing import List, Dict
from pydantic import BaseModel

from app.core.database import get_db
from app.models.news import NewsItem
from app.models.trade import Trade
from app.models.user import User
from app.routes.auth import get_current_user
from app.services.llm import LLMService

router = APIRouter()

class DailyBriefOut(BaseModel):
    summary: str
    timestamp: str

class TradeInsightsOut(BaseModel):
    metrics: Dict
    analysis: str

@router.get("/brief", response_model=DailyBriefOut)
async def get_daily_brief(db: AsyncSession = Depends(get_db)):
    # Fetch top 5 recent news items
    result = await db.execute(
        select(NewsItem).order_by(NewsItem.published_at.desc()).limit(5)
    )
    news_items = result.scalars().all()
    
    if not news_items:
        return {"summary": "No recent news available to generate a briefing.", "timestamp": ""}

    # Prepare context for LLM
    context = [
        {
            "title": item.title,
            "sentiment_label": item.sentiment_label
        }
        for item in news_items
    ]
    
    summary = await LLMService.generate_brief(context)
    
    from datetime import datetime
    return {
        "summary": summary,
        "timestamp": datetime.now().isoformat()
    }

@router.get("/trades", response_model=TradeInsightsOut)
async def get_trade_insights(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    print(f"Analyzing trades for user {current_user.id}")
    # Fetch user trades
    result = await db.execute(
        select(Trade).where(Trade.user_id == current_user.id)
    )
    trades = result.scalars().all()
    
    if not trades:
        return {
            "metrics": {
                "win_rate": 0,
                "profit_factor": 0,
                "total_trades": 0,
                "best_trade": 0,
                "worst_trade": 0
            },
            "analysis": "Upload some trades to get AI insights!"
        }
        
    # Calculate metrics
    wins = [t for t in trades if t.pnl > 0]
    losses = [t for t in trades if t.pnl <= 0]
    
    total_profit = sum(t.pnl for t in wins)
    total_loss = abs(sum(t.pnl for t in losses))
    
    win_rate = round((len(wins) / len(trades)) * 100, 1)
    profit_factor = round(total_profit / total_loss, 2) if total_loss > 0 else float('inf')
    
    best_trade = max(trades, key=lambda t: t.pnl).pnl
    worst_trade = min(trades, key=lambda t: t.pnl).pnl
    
    metrics = {
        "win_rate": float(win_rate),
        "profit_factor": float(profit_factor),
        "total_trades": len(trades),
        "best_trade": float(best_trade),
        "worst_trade": float(worst_trade)
    }
    
    analysis = await LLMService.generate_insights(metrics)
    
    return {
        "metrics": metrics,
        "analysis": analysis
    }
