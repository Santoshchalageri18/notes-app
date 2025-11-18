from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional
from app.core.security import decode_access_token
from app.services.user_service import UserService


security = HTTPBearer()


async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Get current authenticated user."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        token = credentials.credentials
        print(f"Received token: {token[:20]}...") # Debug log
        
        payload = decode_access_token(token)
        print(f"Decoded payload: {payload}") # Debug log
        
        if payload is None:
            print("Payload is None") # Debug log
            raise credentials_exception
        
        user_id: str = payload.get("sub")
        print(f"User ID from token: {user_id}") # Debug log
        
        if user_id is None:
            print("User ID is None") # Debug log
            raise credentials_exception
        
        user = await UserService.get_user_by_id(user_id)
        print(f"User found: {user is not None}") # Debug log
        
        if user is None:
            print("User not found in database") # Debug log
            raise credentials_exception
        
        return user
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Authentication error: {type(e).__name__}: {e}") # Debug log
        raise credentials_exception
