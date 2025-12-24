import asyncio
from app.core.database import engine, Base
from app.models.user import User
from app.models.trade import Trade
from app.models.watchlist import WatchlistItem
from app.models.news import NewsItem
from app.models.sentiment import SentimentSnapshot
from app.models.calendar import EconomicEvent

async def init_models():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Tables created successfully.")

if __name__ == "__main__":
    asyncio.run(init_models())
