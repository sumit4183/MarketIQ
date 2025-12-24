from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime, timedelta
import httpx
import csv
import io
import time
import random
from app.core.config import settings

router = APIRouter()

class EconomicEvent(BaseModel):
    id: str
    date: datetime
    event: str
    country: str
    impact: str  # High, Medium, Low
    actual: Optional[str] = None
    forecast: Optional[str] = None
    previous: Optional[str] = None

# Simple in-memory cache: {start_date_str: (timestamp, data)}
EVENTS_CACHE = {}
CACHE_TTL = 3600  # 1 hour

@router.get("/events", response_model=List[EconomicEvent])
async def get_economic_events(start_date: Optional[str] = None):
    """
    Fetch Economic Calendar from TradingEconomics (Scraping).
    Respected Date Range: ?d1=YYYY-MM-DD&d2=YYYY-MM-DD
    """
    events = []
    
    try:
        # Determine requested start date
        query_start = datetime.now()
        if start_date:
            try:
                query_start = datetime.strptime(start_date, "%Y-%m-%d")
            except ValueError:
                pass
        
        # TradingEconomics URL structure
        # https://tradingeconomics.com/calendar?d1=2025-11-26&d2=2025-12-03
        query_end = query_start + timedelta(days=7)
        d1 = query_start.strftime('%Y-%m-%d')
        d2 = query_end.strftime('%Y-%m-%d')
        url = f"https://tradingeconomics.com/calendar?d1={d1}&d2={d2}"
        
        # Check Cache
        cache_key = f"te_econ_{d1}_{d2}"
        if cache_key in EVENTS_CACHE and (time.time() - EVENTS_CACHE[cache_key][0] < CACHE_TTL):
            print("DEBUG: Serving TradingEconomics Events from cache")
            return EVENTS_CACHE[cache_key][1]

        # Debug Logging to File
        with open("/tmp/calendar_debug.log", "a") as f:
            f.write(f"\n--- Request: {url} ---\n")

        print(f"DEBUG: Fetching TradingEconomics Events from {url}")
        
        # Use subprocess to run the scraper script
        # This avoids issues where uvicorn environment causes requests to fail/redirect
        import subprocess
        import json
        import sys
        
        scraper_script = "app/services/scraper.py"
        
        # Run script
        # python app/services/scraper.py d1 d2
        cmd = [sys.executable, scraper_script, d1, d2]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=20)
        
        if result.returncode == 0:
            try:
                raw_events = json.loads(result.stdout)
                for ev in raw_events:
                    events.append(EconomicEvent(
                        id=ev['id'],
                        date=datetime.fromisoformat(ev['date']),
                        event=ev['event'],
                        country=ev['country'],
                        impact=ev['impact'],
                        actual=ev['actual'],
                        forecast=ev['forecast'],
                        previous=ev['previous']
                    ))
            except json.JSONDecodeError:
                print(f"Error decoding JSON from scraper: {result.stdout[:100]}")
        else:
            print(f"Scraper subprocess failed: {result.stderr}")

        # Cache result
        EVENTS_CACHE[cache_key] = (time.time(), events)
            
    except Exception as e:
        import traceback
        tb = traceback.format_exc()
        print(f"Error fetching events: {tb}")
        return []

    return sorted(events, key=lambda x: x.date)
