from sqlalchemy.orm import Session
from app.models.like import Like
from app.exceptions import NotFoundError, ConflictError


class LikeRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, like_id: int) -> Like:
        like = self.db.query(Like).filter(Like.id == like_id).first()
        if not like:
            raise NotFoundError(f"Like with id {like_id} not found")
        return like

    def get_by_post(self, post_id: int) -> list[Like]:
        return self.db.query(Like).filter(Like.post_id == post_id).all()

    def get_by_user_and_post(self, user_id: int, post_id: int) -> Like | None:
        return self.db.query(Like).filter(
            Like.user_id == user_id,
            Like.post_id == post_id
        ).first()

    def create(self, user_id: int, post_id: int) -> Like:
        # Check if like already exists
        existing_like = self.get_by_user_and_post(user_id, post_id)
        if existing_like:
            raise ConflictError("Like already exists")

        like = Like(user_id=user_id, post_id=post_id)
        self.db.add(like)
        self.db.commit()
        self.db.refresh(like)
        return like

    def delete(self, user_id: int, post_id: int) -> None:
        like = self.get_by_user_and_post(user_id, post_id)
        if not like:
            raise NotFoundError("Like not found")
        
        self.db.delete(like)
        self.db.commit()

    def toggle(self, user_id: int, post_id: int) -> tuple[Like | None, bool]:
        """Toggle like. Returns (like, created)"""
        existing_like = self.get_by_user_and_post(user_id, post_id)
        if existing_like:
            self.delete(user_id, post_id)
            return (None, False)
        else:
            like = self.create(user_id, post_id)
            return (like, True)

