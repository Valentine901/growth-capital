from pydantic import BaseModel
import uuid 

class CreateUserSchema(BaseModel):
    first_name: str 
    last_name: str
    email: str
    phone: str 
    referral_code: str | None
    password: str

class UserLoginSchema(BaseModel):
    email: str
    password: str 



class UserResponseSchema(BaseModel):
    id: uuid.UUID
    first_name: str 
    last_name: str
    email: str
    phone: str 
    role: str
    referral_code: str | None


    class Config:
        from_attributes = True
    