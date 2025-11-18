from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime


class UserCreate(BaseModel):
    user_name: str = Field(..., min_length=3, max_length=50)
    user_email: EmailStr
    password: str = Field(..., min_length=6)
    

class UserLogin(BaseModel):
    user_email: EmailStr
    password: str


class UserResponse(BaseModel):
    user_id: str
    user_name: str
    user_email: str
    created_on: datetime
    last_update: datetime


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_id: Optional[str] = None
