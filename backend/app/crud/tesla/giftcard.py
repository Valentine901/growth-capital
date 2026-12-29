from sqlalchemy.orm import Session
from sqlalchemy import select 
from models.tesla_table import GiftCard
import uuid

class BaseGiftCard:
    @staticmethod
    def create(data: dict, db: Session):
        try:
            obj = GiftCard(**data)
            db.add(obj)
            db.flush()
            db.commit()
            db.refresh(obj)
            return obj
        except Exception:
            db.rollback()
            raise

    @staticmethod
    def get_giftcards(db: Session):
        queries = select(GiftCard).order_by(GiftCard.created_at.desc())
        result = db.execute(queries)
        return result.scalars().all()
    
    @staticmethod
    def get_giftcard(giftcard_id: uuid.UUID, db: Session):
        query = select(GiftCard).where(GiftCard.id == giftcard_id) 
        result = db.execute(query)
        return result.scalar_one_or_none()
    
    @staticmethod 
    def delete(obj, db:Session):
        db.delete(obj)
        db.commit()
        