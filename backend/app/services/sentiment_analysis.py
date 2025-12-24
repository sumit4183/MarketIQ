from transformers import pipeline
import torch

class SentimentService:
    _analyzer = None

    @classmethod
    def get_analyzer(cls):
        if cls._analyzer is None:
            print("Loading FinBERT model...")
            # Use CPU to avoid MPS issues on some Macs unless explicitly handled, 
            # and for simplicity in this setup.
            device = -1 
            cls._analyzer = pipeline(
                "sentiment-analysis",
                model="ProsusAI/finbert",
                device=device
            )
            print("FinBERT model loaded.")
        return cls._analyzer

    @staticmethod
    def analyze(text: str):
        analyzer = SentimentService.get_analyzer()
        # Truncate to 512 tokens roughly to avoid errors, though pipeline handles some
        result = analyzer(text[:512])[0]
        return {
            "label": result['label'],
            "score": result['score']
        }

    @staticmethod
    async def create_snapshot(db):
        from sqlalchemy import select, func, Float
        from datetime import datetime, timedelta
        from app.models.news import NewsItem
        from app.models.sentiment import SentimentSnapshot
        from sqlalchemy.ext.asyncio import AsyncSession # Added for type hint

        # Aggregate for the last 7 days to ensure we capture recent trends
        
        today = datetime.now().date()
        
        for i in range(8): # Today + past 7 days
            target_date = today - timedelta(days=i)
            
            # Calculate average score and count for target_date
            result = await db.execute(
                select(
                    func.avg(NewsItem.sentiment_score.cast(Float)),
                    func.count(NewsItem.id)
                ).filter(func.date(NewsItem.published_at) == target_date)
            )
            avg_score, count = result.one()
            
            if count and count > 0:
                # Check if snapshot exists
                existing = await db.execute(
                    select(SentimentSnapshot).filter(SentimentSnapshot.date == target_date)
                )
                snapshot = existing.scalars().first()
                
                if snapshot:
                    snapshot.average_score = float(avg_score)
                    snapshot.article_count = count
                else:
                    snapshot = SentimentSnapshot(
                        date=target_date,
                        average_score=float(avg_score),
                        article_count=count
                    )
                    db.add(snapshot)
        
        await db.commit()
