from sqlalchemy.orm import Session
from app.exceptions import NotFoundError, ConflictError
from app.services.base import BaseService


class LikeService(BaseService):
    """Сервис для работы с лайками"""
    
    def toggle_like(
        self,
        user_id: int,
        post_id: int
    ) -> dict:
        """Переключение лайка на посте"""
        # Проверка существования поста
        self.posts.get_by_id(post_id)
        
        # Переключение лайка
        like, created = self.likes.toggle(user_id, post_id)
        
        return {
            "liked": created,
            "message": "Post liked" if created else "Post unliked"
        }

    def get_post_likes_count(self, post_id: int) -> int:
        """Получение количества лайков у поста"""
        # Проверка существования поста
        self.posts.get_by_id(post_id)
        
        likes = self.likes.get_by_post(post_id)
        return len(likes)

    def is_liked(self, user_id: int, post_id: int) -> bool:
        """Проверка, лайкнул ли пользователь пост"""
        like = self.likes.get_by_user_and_post(user_id, post_id)
        return like is not None

