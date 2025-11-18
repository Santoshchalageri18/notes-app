from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, EmailStr
import uuid


class UserModel(BaseModel):
    user_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_name: str = Field(..., min_length=3, max_length=50)
    user_email: EmailStr
    password: str
    last_update: datetime = Field(default_factory=datetime.utcnow)
    created_on: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_schema_extra = {
            "example": {
                "user_name": "john_doe",
                "user_email": "john@example.com",
                "password": "hashed_password_here"
            }
        }
