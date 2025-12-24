from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
import csv
import io
from datetime import datetime

from app.core.database import get_db
from app.models.user import User
from app.models.trade import Trade
from app.schemas.trade import TradeOut
from app.core.security import create_access_token # Not needed here but good for ref
from app.routes.auth import get_current_user # We need to implement this dependency

router = APIRouter()

@router.post("/upload", response_model=List[TradeOut])
async def upload_trades(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Invalid file format. Please upload a CSV.")

    content = await file.read()
    decoded_content = content.decode('utf-8')
    csv_reader = csv.DictReader(io.StringIO(decoded_content))

    trades_to_add = []
    
    # Expected columns: symbol, side, quantity, price, executed_at
    # executed_at format assumption: YYYY-MM-DD HH:MM:SS
    
    try:
        for row in csv_reader:
            # Basic validation/normalization
            symbol = row.get('symbol') or row.get('Symbol')
            side = row.get('side') or row.get('Side')
            quantity = row.get('quantity') or row.get('Quantity')
            price = row.get('price') or row.get('Price')
            executed_at_str = row.get('executed_at') or row.get('ExecutedAt') or row.get('Date')

            pnl = row.get('pnl') or row.get('PnL') or row.get('profit') or '0'

            if not all([symbol, side, quantity, price, executed_at_str]):
                continue # Skip invalid rows or raise error

            # Parse date - simplistic approach for now
            try:
                executed_at = datetime.fromisoformat(executed_at_str)
            except ValueError:
                # Fallback for common formats if needed
                executed_at = datetime.now() # Placeholder if parsing fails, strictly should error

            trade = Trade(
                user_id=current_user.id,
                symbol=symbol.upper(),
                side=side.lower(),
                quantity=float(quantity),
                price=float(price),
                pnl=float(pnl),
                executed_at=executed_at
            )
            trades_to_add.append(trade)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error parsing CSV: {str(e)}")

    if not trades_to_add:
        raise HTTPException(status_code=400, detail="No valid trades found in CSV")

    db.add_all(trades_to_add)
    await db.commit()
    
    # Refresh to get IDs
    for trade in trades_to_add:
        await db.refresh(trade)
        
    return trades_to_add

@router.get("/", response_model=List[TradeOut])
async def get_trades(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Trade).filter(Trade.user_id == current_user.id))
    return result.scalars().all()
