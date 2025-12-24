from pydantic import BaseModel
from datetime import datetime
from typing import Literal
from uuid import UUID

class TradeBase(BaseModel):
    symbol: str
    side: Literal['buy', 'sell', 'BUY', 'SELL']
    quantity: float
    price: float
    pnl: float | None = None
    executed_at: datetime

class TradeCreate(TradeBase):
    pass

class TradeOut(TradeBase):
    id: UUID
    user_id: UUID
    created_at: datetime

    class Config:
        from_attributes = True
