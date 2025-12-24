import asyncio
import random
from datetime import datetime, timedelta
from app.core.database import SessionLocal
from app.models.sentiment import SentimentSnapshot

async def seed_data():
    async with SessionLocal() as db:
        print("Seeding sentiment snapshots...")
        
        # Clear existing
        # await db.execute("DELETE FROM sentiment_snapshots")
        
        today = datetime.now().date()
        
        for i in range(7):
            date = today - timedelta(days=i)
            
            # Create random realistic score
            # Trend: slightly positive
            base = 0.1
            noise = random.uniform(-0.3, 0.3)
            score = base + noise
            score = max(-1.0, min(1.0, score))
            
            snapshot = SentimentSnapshot(
                date=date,
                average_score=score,
                article_count=random.randint(5, 20)
            )
            db.add(snapshot)
            print(f"Added snapshot for {date}: {score:.2f}")
            
        await db.commit()
        print("Done!")

if __name__ == "__main__":
    asyncio.run(seed_data())
