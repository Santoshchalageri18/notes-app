from fastapi import APIRouter, Depends
from app.schemas.user import UserResponse
from app.middleware.auth import get_current_user


router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current user information."""
    # Remove password from response
    current_user.pop("password", None)
    return current_user
