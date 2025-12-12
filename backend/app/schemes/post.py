from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from app.schemes.user import UserResponse
from app.schemes.comment import CommentResponse
from app.schemes.like import LikeResponse


class PostBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=500)
    content: str = Field(..., min_length=1)
    image: Optional[str] = None


class PostCreate(PostBase):
    pass


class PostUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=500)
    content: Optional[str] = Field(None, min_length=1)
    image: Optional[str] = None


class PostResponse(PostBase):
    id: int
    author_id: int
    created_at: datetime
    author: Optional[UserResponse] = None
    comments: Optional[List[CommentResponse]] = []
    likes: Optional[List[LikeResponse]] = []
    
    class Config:
        from_attributes = True

