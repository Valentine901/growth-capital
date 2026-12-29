from fastapi import Depends, APIRouter, File, UploadFile, Form, HTTPException
from fastapi.concurrency import run_in_threadpool
import mimetypes
from typing import Annotated, Optional, List
from sqlalchemy.orm import Session
import uuid 
from models.tesla_table import TeslaUser
from dependencies.auth import BaseAuth
from crud.tesla.giftcard import BaseGiftCard
from settings.database_engine import get_db
from services.cloudinary import upload_img
from schemas.tesla.giftcard import GiftCardResponse

import cloudinary.uploader

router = APIRouter(prefix="/tesla", tags=["GiftCard"])

DatabaseEngine = Annotated[Session, Depends(get_db)]
CurrentUser = Annotated[TeslaUser, Depends(BaseAuth.get_tesla_current_user)]


def delete_image(public_id: str) -> None:
    result = cloudinary.uploader.destroy(public_id, invalidate=True)
    if result.get("result") not in ("ok", "not found"):
        raise HTTPException(502, "Could not delete image")

@router.post("/payment/giftcard/")
async def payment_with_giftcard(
    current_user: CurrentUser,
    db: DatabaseEngine,
    file: Annotated[UploadFile, File()], 
    code: Annotated[Optional[str], Form()] = None):
    if file is None:
         raise HTTPException(
            status_code=400,
            detail="Image is required"
         )
    mime_type, _ = mimetypes.guess_file_type(file.filename)
    #mime_type Output: 'image/jpeg'
    if not file.content_type or not file.content_type.startswith("image/") or not mime_type in {"image/jpeg", "image/webp", "image/png"}:
            raise HTTPException(
                status_code=400,
                detail="Only image files are allowed"
            )

    try:
        result = upload_img(file)
        if not code:
            code = None
        data = BaseGiftCard.create(data={"image": result["url"], "code": code, "public_id": result["public_id"], "user_id": current_user.id}, db=db)
        return {
            "id": data.id,
            "user_id": data.user_id,
            "image": data.image,
            "public_id": result["public_id"]
        }

    except Exception as e:
        print(e)
        raise HTTPException(
            status_code=500,
            detail="Image upload failed"
        )

    finally:
        await file.close()


@router.get("/giftcards", response_model=List[GiftCardResponse])
def get_giftcards(db: DatabaseEngine):
    return BaseGiftCard.get_giftcards(db=db)


@router.delete("/delete-giftcard/{giftcard_id}", status_code=204)
async def delete_giftcard(
    giftcard_id: uuid.UUID,
    db: DatabaseEngine,
):
    giftcard = BaseGiftCard.get_giftcard(giftcard_id, db=db)
    if giftcard is None:
        raise HTTPException(status_code=404, detail="Giftcard not found")

    if giftcard.public_id:
        delete_image(giftcard.public_id)
    
    BaseGiftCard.delete(giftcard, db)
    return {
        "message": "Giftcard record deleted successfully"
    }
    