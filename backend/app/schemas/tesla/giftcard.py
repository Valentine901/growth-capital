from pydantic import BaseModel, ConfigDict
from typing import Optional, List 
import uuid 

class GiftCardResponse(BaseModel):
    id: uuid.UUID
    code: Optional[str] = None 
    image: str
    public_id: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)