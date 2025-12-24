from sqlalchemy import Column, Float, DateTime, Integer, func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from app.core.database import Base

class SentimentSnapshot(Base):
    __tablename__ = "sentiment_snapshots"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    date = Column(DateTime(timezone=True), nullable=False)
    average_score = Column(Float, nullable=False)
    article_count = Column(Integer, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
