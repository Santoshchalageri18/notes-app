from datetime import datetime
from typing import Optional
from app.core.database import get_database
from app.core.security import get_password_hash, verify_password
from app.models.user import UserModel


class UserService:
    @staticmethod
    async def create_user(user_data: dict) -> dict:
        """Create a new user."""
        db = await get_database()
        
        # Check if user already exists
        existing_user = await db.users.find_one({"user_email": user_data["user_email"]})
        if existing_user:
            return None
        
        # Hash the password
        user_data["password"] = get_password_hash(user_data["password"])
        
        # Create user model
        user = UserModel(**user_data)
        user_dict = user.model_dump()
        
        # Insert into database
        await db.users.insert_one(user_dict)
        
        return user_dict
    
    @staticmethod
    async def authenticate_user(email: str, password: str) -> Optional[dict]:
        """Authenticate a user."""
        db = await get_database()
        user = await db.users.find_one({"user_email": email})
        
        if not user:
            return None
        
        if not verify_password(password, user["password"]):
            return None
        
        return user
    
    @staticmethod
    async def get_user_by_id(user_id: str) -> Optional[dict]:
        """Get user by ID."""
        db = await get_database()
        user = await db.users.find_one({"user_id": user_id})
        return user
    
    @staticmethod
    async def get_user_by_email(email: str) -> Optional[dict]:
        """Get user by email."""
        db = await get_database()
        user = await db.users.find_one({"user_email": email})
        return user
