from sqlalchemy.orm import Session
from app.models.follow import Follow
from app.exceptions import NotFoundError, ConflictError, ValidationError


class FollowRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, follow_id: int) -> Follow:
        follow = self.db.query(Follow).filter(Follow.id == follow_id).first()
        if not follow:
            raise NotFoundError(f"Follow with id {follow_id} not found")
        return follow

    def get_following(self, follower_id: int) -> list[Follow]:
        return self.db.query(Follow).filter(Follow.follower_id == follower_id).all()

    def get_followers(self, following_id: int) -> list[Follow]:
        return self.db.query(Follow).filter(Follow.following_id == following_id).all()

    def get_following_ids(self, follower_id: int) -> list[int]:
        follows = self.get_following(follower_id)
        return [f.following_id for f in follows]

    def get_followers_ids(self, following_id: int) -> list[int]:
        follows = self.get_followers(following_id)
        return [f.follower_id for f in follows]

    def is_following(self, follower_id: int, following_id: int) -> bool:
        return (
            self.db.query(Follow)
            .filter(
                Follow.follower_id == follower_id,
                Follow.following_id == following_id
            )
            .first() is not None
        )

    def create(self, follower_id: int, following_id: int) -> Follow:
        # Check if trying to follow self
        if follower_id == following_id:
            raise ValidationError("Cannot follow yourself")

        # Check if already following
        if self.is_following(follower_id, following_id):
            raise ConflictError("Already following this user")

        follow = Follow(follower_id=follower_id, following_id=following_id)
        self.db.add(follow)
        self.db.commit()
        self.db.refresh(follow)
        return follow

    def delete(self, follower_id: int, following_id: int) -> None:
        follow = (
            self.db.query(Follow)
            .filter(
                Follow.follower_id == follower_id,
                Follow.following_id == following_id
            )
            .first()
        )
        if not follow:
            raise NotFoundError("Follow relationship not found")

        self.db.delete(follow)
        self.db.commit()

    def toggle(self, follower_id: int, following_id: int) -> tuple[Follow | None, bool]:
        """Toggle follow. Returns (follow, created)"""
        if follower_id == following_id:
            raise ValidationError("Cannot follow yourself")

        if self.is_following(follower_id, following_id):
            self.delete(follower_id, following_id)
            return (None, False)
        else:
            follow = self.create(follower_id, following_id)
            return (follow, True)

