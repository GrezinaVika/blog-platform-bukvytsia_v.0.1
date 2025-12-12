from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.post import Post
from app.schemes.post import PostCreate, PostUpdate
from app.exceptions import NotFoundError, ForbiddenError


class PostRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, post_id: int) -> Post:
        post = self.db.query(Post).filter(Post.id == post_id).first()
        if not post:
            raise NotFoundError(f"Post with id {post_id} not found")
        return post

    def get_all(self, skip: int = 0, limit: int = 100) -> list[Post]:
        return (
            self.db.query(Post)
            .order_by(desc(Post.created_at))
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_by_author(self, author_id: int, skip: int = 0, limit: int = 100) -> list[Post]:
        return (
            self.db.query(Post)
            .filter(Post.author_id == author_id)
            .order_by(desc(Post.created_at))
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_feed(self, user_id: int, following_ids: list[int], skip: int = 0, limit: int = 100) -> list[Post]:
        # Get posts from user and users they follow
        user_ids = [user_id] + following_ids
        return (
            self.db.query(Post)
            .filter(Post.author_id.in_(user_ids))
            .order_by(desc(Post.created_at))
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create(self, author_id: int, post_data: PostCreate) -> Post:
        post = Post(
            author_id=author_id,
            title=post_data.title,
            content=post_data.content,
            image=post_data.image
        )
        self.db.add(post)
        self.db.commit()
        self.db.refresh(post)
        return post

    def update(self, post_id: int, author_id: int, post_data: PostUpdate) -> Post:
        post = self.get_by_id(post_id)
        
        # Check if user is the author
        if post.author_id != author_id:
            raise ForbiddenError("You can only update your own posts")

        if post_data.title is not None:
            post.title = post_data.title
        if post_data.content is not None:
            post.content = post_data.content
        if post_data.image is not None:
            post.image = post_data.image

        self.db.commit()
        self.db.refresh(post)
        return post

    def delete(self, post_id: int, author_id: int) -> None:
        post = self.get_by_id(post_id)
        
        # Check if user is the author
        if post.author_id != author_id:
            raise ForbiddenError("You can only delete your own posts")

        self.db.delete(post)
        self.db.commit()

