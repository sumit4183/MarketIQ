import asyncio
import sys
import os

# Add the current directory to sys.path to make imports work
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import text
from app.core.database import SessionLocal

async def reset_db():
    async with SessionLocal() as session:
        print("Deleting all users...")
        try:
            # Using TRUNCATE with CASCADE to handle foreign keys
            await session.execute(text("TRUNCATE TABLE users CASCADE;"))
            await session.commit()
            print("All users deleted successfully.")
        except Exception as e:
            print(f"Error deleting users: {e}")
            await session.rollback()

if __name__ == "__main__":
    asyncio.run(reset_db())
