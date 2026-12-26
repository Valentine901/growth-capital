from fastapi import Depends, APIRouter
from sqlalchemy.orm import Session 
from typing import Annotated
from dependencies.auth import BaseAuth
from settings.database_engine import get_db
from models.tables import User 
from crud.invest.commission import BaseCommission

router = APIRouter(prefix="/commission", tags=["Commission"])

CurrentUser = Annotated[User, Depends(BaseAuth.get_current_user)]
DatabaseEngine = Annotated[Session, Depends(get_db)]
@router.get("/secured/total-commission/") 
def get_user_total_commissions(user: CurrentUser, db: DatabaseEngine):
    total_commission = BaseCommission.get_total_commission(user.id, db=db)
    return total_commission

@router.get("/secured/referred-user/")
def get_referred_user(user: CurrentUser, db: DatabaseEngine):
    referrers = BaseCommission.get_referred_users(user.id, db=db)
    return referrers