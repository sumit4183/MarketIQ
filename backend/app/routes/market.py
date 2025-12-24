from fastapi import APIRouter, HTTPException
import yfinance as yf
from typing import List, Dict, Any
from pydantic import BaseModel
import re
from collections import Counter
from app.core.database import SessionLocal
from app.models.news import NewsItem
from sqlalchemy import select
from datetime import datetime, timedelta
import requests
from app.core.config import settings
import pandas as pd

router = APIRouter()

class TrendingTicker(BaseModel):
    symbol: str
    name: str
    price: str
    change: str
    isPositive: bool
    vol: str

# Global Cache
MARKET_CACHE = {
    "trending": {"data": [], "updated": datetime.min},
    "movers": {"data": [], "updated": datetime.min}
}

async def fetch_market_data(tickers: List[str]) -> List[Dict[str, Any]]:
    """
    Robust fetch using Yahoo Chart API (Last Candle Logic).
    """
    data = []
    if not tickers: return []
    
    session = requests.Session()
    session.headers.update({"User-Agent": "Mozilla/5.0"})
    
    for symbol in tickers:
        try:
            # Yahoo Chart API with Pre-Market
            url = f"https://query1.finance.yahoo.com/v8/finance/chart/{symbol}?interval=1m&range=1d&includePrePost=true"
            res = session.get(url, timeout=2)
            
            if res.status_code == 200:
                j = res.json()
                result = j['chart']['result'][0]
                meta = result['meta']
                
                # Get Last Candle Close for Real-Time Price
                indicators = result['indicators']['quote'][0]
                closes = indicators['close']
                
                # Find last non-null close
                current_price = None
                for price in reversed(closes):
                    if price is not None:
                        current_price = price
                        break
                
                if current_price is None:
                    current_price = meta.get('regularMarketPrice')
                
                # Previous Close
                prev_close = meta.get('chartPreviousClose') or meta.get('previousClose')
                
                if current_price and prev_close:
                    change = ((current_price - prev_close) / prev_close) * 100
                    
                    # Volume Logic (Mock based on change magnitude since 1m vol is partial)
                    abs_c = abs(change)
                    if abs_c > 5: v_label = "Extreme Vol"
                    elif abs_c > 2: v_label = "Very High Vol"
                    elif abs_c > 1: v_label = "High Vol"
                    else: v_label = "Normal Vol"
                    
                    data.append({
                        "symbol": symbol,
                        "name": symbol, # Chart API doesn't give shortName, use symbol
                        "price": current_price,
                        "change_pct": change,
                        "vol": v_label
                    })
                    continue
        except:
            pass
            
    # Fallback to Finnhub if Yahoo failed completely
    if len(data) < len(tickers) // 2:
        api_key = settings.FINNHUB_API_KEY
        if api_key:
            for symbol in tickers:
                if any(d['symbol'] == symbol for d in data): continue
                try:
                    url = f"https://finnhub.io/api/v1/quote?symbol={symbol}&token={api_key}"
                    r = requests.get(url)
                    q = r.json()
                    if 'c' in q:
                        data.append({
                            "symbol": symbol,
                            "name": symbol,
                            "price": q['c'],
                            "change_pct": q['dp'],
                            "vol": "Normal Vol" # Finnhub doesn't provide easy volume label
                        })
                except:
                    continue
                    
    return data

@router.get("/trending", response_model=List[TrendingTicker])
async def get_trending_tickers():
    global MARKET_CACHE
    if (datetime.now() - MARKET_CACHE["trending"]["updated"]).total_seconds() < 300 and MARKET_CACHE["trending"]["data"]:
        return MARKET_CACHE["trending"]["data"]

    async with SessionLocal() as db:
        cutoff = datetime.now() - timedelta(hours=24)
        result = await db.execute(select(NewsItem).filter(NewsItem.published_at > cutoff))
        articles = result.scalars().all()

    ticker_counts = Counter()
    popular = ["NVDA", "TSLA", "AAPL", "AMD", "MSFT", "GOOGL", "AMZN", "META", "PLTR", "COIN", "SMCI", "ARM"]
    
    for a in articles:
        text = a.title + " " + a.summary
        matches = re.findall(r'\$([A-Z]{2,5})', text)
        ticker_counts.update(matches)
        for t in popular:
            if t in text: ticker_counts[t] += 1

    found = [t[0] for t in ticker_counts.most_common()]
    top = found[:4]
    if len(top) < 4:
        for t in popular:
            if t not in top:
                top.append(t)
                if len(top) >= 4: break
    
    raw_data = await fetch_market_data(top)
    
    formatted = []
    for d in raw_data:
        formatted.append({
            "symbol": d['symbol'],
            "name": d['name'],
            "price": f"{d['price']:,.2f}",
            "change": f"{d['change_pct']:+.2f}%",
            "isPositive": d['change_pct'] >= 0,
            "vol": d['vol']
        })
        
    if formatted:
        MARKET_CACHE["trending"]["data"] = formatted
        MARKET_CACHE["trending"]["updated"] = datetime.now()
        
    return formatted

@router.get("/movers")
async def get_top_movers():
    global MARKET_CACHE
    if (datetime.now() - MARKET_CACHE["movers"]["updated"]).total_seconds() < 900 and MARKET_CACHE["movers"]["data"]:
        return MARKET_CACHE["movers"]["data"]

    scan_list = [
        "NVDA", "TSLA", "AMD", "PLTR", "AAPL", "MSFT", "GOOGL", "AMZN", "META", "COIN", 
        "SMCI", "ARM", "NFLX", "INTC", "BA", "DIS", "JPM", "BAC", "WMT", "TGT", 
        "XOM", "CVX", "PFE", "MRNA", "UBER", "HOOD", "RIVN", "LCID", "MARA", "RIOT",
        "GME", "AMC", "DKNG", "SOFI", "PYPL", "SQ", "SHOP", "SNOW", "CRWD", "PANW"
    ]
    
    raw_data = await fetch_market_data(scan_list)
    
    raw_data.sort(key=lambda x: x['change_pct'], reverse=True)
    
    gainers = raw_data[:3]
    losers = sorted(raw_data, key=lambda x: x['change_pct'])[:3]
    
    result = {
        "gainers": [{"symbol": g['symbol'], "price": f"{g['price']:,.2f}", "change": f"+{g['change_pct']:.2f}%"} for g in gainers],
        "losers": [{"symbol": l['symbol'], "price": f"{l['price']:,.2f}", "change": f"{l['change_pct']:.2f}%"} for l in losers]
    }
    
    if raw_data:
        MARKET_CACHE["movers"]["data"] = result
        MARKET_CACHE["movers"]["updated"] = datetime.now()
        
    return result
