from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.schemes.user import UserResponse


class FollowResponse(BaseModel):
    id: int
    follower_id: int
    following_id: int
    created_at: datetime
    follower: Optional[UserResponse] = None
    following: Optional[UserResponse] = None
    
    class Config:
        from_attributes = True

