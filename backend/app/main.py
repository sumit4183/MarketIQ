from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routes import auth, trades, sentiment, news, rag, watchlist, calendar, analysis, market
from contextlib import asynccontextmanager
import asyncio
from app.core.database import SessionLocal
from app.services.rss import RSSService

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    asyncio.create_task(news_fetch_loop())
    yield
    # Shutdown

async def news_fetch_loop():
    while True:
        try:
            print("Running background news fetch...")
            async with SessionLocal() as db:
                count = await RSSService.fetch_and_store_news(db)
                print(f"Background fetch: {count} new articles")
        except Exception as e:
            print(f"Background fetch error: {e}")
        
        # Wait 15 minutes
        await asyncio.sleep(900)

app = FastAPI(title=settings.PROJECT_NAME, lifespan=lifespan)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(trades.router, prefix="/trades", tags=["trades"])
app.include_router(sentiment.router, prefix="/sentiment", tags=["sentiment"])
app.include_router(news.router, prefix="/news", tags=["news"])
app.include_router(rag.router, prefix="/rag", tags=["rag"])
app.include_router(watchlist.router, prefix="/watchlist", tags=["watchlist"])
app.include_router(calendar.router, prefix="/calendar", tags=["calendar"])
app.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
app.include_router(market.router, prefix="/market", tags=["market"])

@app.get("/")
async def root():
    return {"message": "Welcome to MarketIQ Hub API"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
