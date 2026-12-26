from sqlalchemy.orm import Session 
from sqlalchemy import select 
from models.tables import User 
import uuid 


class BaseUser:

    @staticmethod
    def get_user_by_id(user_id: uuid.UUID, db: Session):
        query = select(User).where(User.id == user_id)
        result = db.execute(query)
        user = result.scalar_one_or_none()
        return user 

    @staticmethod
    def get_users_by_role(role: str, db: Session):
        query = select(User).where(User.role == role)
        result = db.execute(query)
        users = result.scalars().all()
        return users

    @staticmethod
    def get_user_by_referral_code(code, db: Session) -> User | None:
        query = select(User).where(User.referral_code==code)
        result = db.execute(query)
        return result.scalar_one_or_none()


    @staticmethod
    def get_user_by_email(email: str, db: Session):
        query = select(User).where(User.email == email)
        result = db.execute(query)
        user = result.scalar_one_or_none()
        return user 

    @staticmethod
    def create_user(data: dict, db: Session) -> User:
        try:
            user = User(**data)
            db.add(user)
            db.commit()
            db.refresh(user)
            return user
        except Exception:
            db.rollback()
            raise
    
    @staticmethod 
    def get_users(db: Session):
        query = select(User).where(User.role == "user")
        result = db.execute(query)
        users = result.scalars().all()
        return users
    
    @staticmethod
    def delete_user(user: User, db: Session):
        db.delete(user)
        db.commit()
        return None