from fastapi import FastAPI, Depends, APIRouter 
from sqlalchemy.orm import Session 
from typing import Annotated

from models.tables import User 
from dependencies.auth import BaseAuth
from settings.database_engine import get_db 
from crud.invest.referral import BaseReferral


CurrentUser = Annotated[User, Depends(BaseAuth.get_current_user)]
DatabaseEngine = Annotated[Session, Depends(get_db)]


router = APIRouter(prefix="/referrals", tags=["Referral"])


@router.get("/count")
def get_total_user_referrals(user: CurrentUser, db: DatabaseEngine):
    return BaseReferral.count_referrals(user.id, db=db)

