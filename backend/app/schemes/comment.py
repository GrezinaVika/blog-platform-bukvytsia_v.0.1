from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from app.schemes.user import UserResponse


class CommentBase(BaseModel):
    text: str = Field(..., min_length=1)


class CommentCreate(CommentBase):
    pass


class CommentResponse(CommentBase):
    id: int
    post_id: int
    author_id: int
    created_at: datetime
    author: Optional[UserResponse] = None
    
    class Config:
        from_attributes = True

