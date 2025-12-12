from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.comment import Comment
from app.schemes.comment import CommentCreate
from app.exceptions import NotFoundError, ForbiddenError


class CommentRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, comment_id: int) -> Comment:
        comment = self.db.query(Comment).filter(Comment.id == comment_id).first()
        if not comment:
            raise NotFoundError(f"Comment with id {comment_id} not found")
        return comment

    def get_by_post(self, post_id: int, skip: int = 0, limit: int = 100) -> list[Comment]:
        return (
            self.db.query(Comment)
            .filter(Comment.post_id == post_id)
            .order_by(desc(Comment.created_at))
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create(self, author_id: int, post_id: int, comment_data: CommentCreate) -> Comment:
        comment = Comment(
            author_id=author_id,
            post_id=post_id,
            text=comment_data.text
        )
        self.db.add(comment)
        self.db.commit()
        self.db.refresh(comment)
        return comment

    def delete(self, comment_id: int, author_id: int) -> None:
        comment = self.get_by_id(comment_id)
        
        # Check if user is the author
        if comment.author_id != author_id:
            raise ForbiddenError("You can only delete your own comments")

        self.db.delete(comment)
        self.db.commit()

