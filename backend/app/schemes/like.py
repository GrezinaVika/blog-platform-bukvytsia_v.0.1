from pydantic import BaseModel
from datetime import datetime
from app.schemes.user import UserResponse


class LikeResponse(BaseModel):
    id: int
    post_id: int
    user_id: int
    created_at: datetime
    user: Optional[UserResponse] = None
    
    class Config:
        from_attributes = True

