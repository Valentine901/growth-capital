from sqlalchemy.orm import Session 
from sqlalchemy import select
from models.tables import Referral
import uuid

class BaseReferral:

    @staticmethod
    def create(data: dict, db: Session):
        try:
            obj = Referral(**data)
            db.add(obj)
            db.flush()
            db.commit()
            db.refresh(obj)
            return obj
        except Exception:
            db.rollback()
            raise
    
    @staticmethod 
    def count_referrals(user_id: uuid.UUID, db: Session):
        query = select(Referral).where(Referral.referrer_id == user_id)
        result = db.execute(query)
        referrals = result.scalars().all()
        return len(referrals)

    @staticmethod 
    def get_referred_user(user_id: uuid.UUID, db: Session) -> Referral | None:
        query = select(Referral).where(Referral.referred_user_id == user_id)
        result = db.execute(query)
        return result.scalar_one_or_none()