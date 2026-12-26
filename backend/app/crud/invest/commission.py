from sqlalchemy.orm import Session
from sqlalchemy import func 
from models.tables import Commission, Referral, User 
import uuid 


class BaseCommission:
    @staticmethod 
    def create(data: dict, db: Session):
        try:
            obj = Commission(**data)
            db.add(obj)
            db.flush()
            db.commit()
            db.refresh(obj)
            return obj 
        except Exception:
            db.rollback()
            raise 
    
    @staticmethod 
    def get_total_commission(user_id, db: Session):

        total = (
            db.query(func.coalesce(func.sum(Commission.commission_amount), 0))
            .join(Referral, Commission.referral_id == Referral.id)
            .filter(Referral.referrer_id == user_id)
            .scalar()
        )

        return total
    
    @staticmethod
    def get_referred_users(user_id: uuid.UUID, db: Session):
        rows = (
            db.query(
                Commission.commission_amount,
                User.first_name,
                User.last_name,
            )
            .join(Referral, Commission.referral_id == Referral.id)
            .join(User, Referral.referred_user_id == User.id) 
            .filter(Referral.referrer_id == user_id)
            .all()
        )

        return [
            {
                "commission_amount": row.commission_amount,
                "first_name": row.first_name,
                "last_name": row.last_name,
            }
            for row in rows
        ]