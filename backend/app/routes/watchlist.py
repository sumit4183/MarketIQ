from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from typing import List
from pydantic import BaseModel
from app.core.database import get_db
from app.models.watchlist import WatchlistItem
from app.models.user import User
from app.routes.auth import get_current_user
from datetime import datetime

router = APIRouter()

class WatchlistItemOut(BaseModel):
    symbol: str
    added_at: datetime

    class Config:
        from_attributes = True

class WatchlistItemCreate(BaseModel):
    symbol: str

@router.get("/", response_model=List[WatchlistItemOut])
async def get_watchlist(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(WatchlistItem).where(WatchlistItem.user_id == current_user.id).order_by(WatchlistItem.added_at.desc())
    )
    return result.scalars().all()

@router.post("/", response_model=WatchlistItemOut)
async def add_to_watchlist(
    item: WatchlistItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Check if already exists
    result = await db.execute(
        select(WatchlistItem).where(
            WatchlistItem.user_id == current_user.id,
            WatchlistItem.symbol == item.symbol.upper()
        )
    )
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Symbol already in watchlist")

    new_item = WatchlistItem(
        user_id=current_user.id,
        symbol=item.symbol.upper()
    )
    db.add(new_item)
    await db.commit()
    await db.refresh(new_item)
    return new_item

@router.delete("/{symbol}")
async def remove_from_watchlist(
    symbol: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(WatchlistItem).where(
            WatchlistItem.user_id == current_user.id,
            WatchlistItem.symbol == symbol.upper()
        )
    )
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Symbol not found in watchlist")

    await db.delete(item)
    await db.commit()
    return {"message": "Symbol removed"}
