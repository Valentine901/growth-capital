from fastapi import Depends, APIRouter, HTTPException, status 
from pydantic import BaseModel, Field
from typing import List, Annotated, Optional 
from sqlalchemy.orm import Session
import uuid 

from models.tables import User, Wallet
from models.enums import UserRole
from error_wrapper import BaseErrorException
from crud.invest.wallet import BaseWallet
from settings.database_engine import get_db
from dependencies.auth import BaseAuth

router = APIRouter(prefix="/admin/wallets", tags=["Admin Wallet Update"])


DatabaseEngine = Annotated[Session, Depends(get_db)]
CurrentUser = Annotated[User, Depends(BaseAuth.get_current_user)]

class AmountIn(BaseModel):
    amount: float = Field(ge=10, allow_inf_nan=False)

def require_admin(current_user: CurrentUser) -> User:
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only admin is allowed to perform this action")
    return current_user

AdminUser = Annotated[User, Depends(require_admin)]

def get_wallet_or_404(user_id: uuid.UUID, db: DatabaseEngine) -> Wallet:
    wallet = BaseWallet.get_wallet(user_id, db)
    if wallet is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Wallet not found")
    return wallet

UserWallet = Annotated[Wallet, Depends(get_wallet_or_404)]

def wallet_response(wallet: Wallet):
    return {"data": {"wallet_id": wallet.id, "balance": wallet.balance}}

@router.get("/{user_id}")
def get_wallet(user_id: uuid.UUID, db: DatabaseEngine):
    return get_wallet_or_404(user_id, db)

@router.put("/increment-wallet/{user_id}")
def increment_wallet(payload: AmountIn, admin: AdminUser, wallet: UserWallet, db: DatabaseEngine):
    return wallet_response(BaseWallet.increment(amount=payload.amount, wallet=wallet, db=db))

@router.put("/decrement-wallet/{user_id}")
def decrement_wallet(payload: AmountIn, admin: AdminUser, wallet: UserWallet, db: DatabaseEngine):
    if payload.amount > wallet.balance:
        BaseErrorException.bad_request("Insufficient funds")
    return wallet_response(BaseWallet.decrement(amount=payload.amount, wallet=wallet, db=db))