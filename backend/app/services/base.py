from sqlalchemy.orm import Session
from app.repositories import (
    UserRepository,
    PostRepository,
    CommentRepository,
    LikeRepository,
    FollowRepository
)


class BaseService:
    """Базовый класс для всех сервисов"""
    
    def __init__(self, db: Session):
        self.db = db
        self.users = UserRepository(db)
        self.posts = PostRepository(db)
        self.comments = CommentRepository(db)
        self.likes = LikeRepository(db)
        self.follows = FollowRepository(db)

