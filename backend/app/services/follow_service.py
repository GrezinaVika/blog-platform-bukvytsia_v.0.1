from sqlalchemy.orm import Session
from app.exceptions import NotFoundError, ValidationError, ConflictError
from app.services.base import BaseService


class FollowService(BaseService):
    """Сервис для работы с подписками"""
    
    def follow_user(
        self,
        follower_id: int,
        following_id: int
    ) -> dict:
        """Подписка на пользователя"""
        # Проверка существования пользователя, на которого подписываются
        self.users.get_by_id(following_id)
        
        # Бизнес-правило: нельзя подписаться на себя
        if follower_id == following_id:
            raise ValidationError("Cannot follow yourself")
        
        # Создание подписки
        follow = self.follows.create(follower_id, following_id)
        
        return {
            "message": "Successfully followed user",
            "follow_id": follow.id
        }

    def unfollow_user(
        self,
        follower_id: int,
        following_id: int
    ) -> dict:
        """Отписка от пользователя"""
        # Проверка существования пользователя
        self.users.get_by_id(following_id)
        
        # Удаление подписки
        self.follows.delete(follower_id, following_id)
        
        return {
            "message": "Successfully unfollowed user"
        }

    def toggle_follow(
        self,
        follower_id: int,
        following_id: int
    ) -> dict:
        """Переключение подписки (подписаться/отписаться)"""
        # Проверка существования пользователя
        self.users.get_by_id(following_id)
        
        # Переключение подписки
        follow, created = self.follows.toggle(follower_id, following_id)
        
        return {
            "following": created,
            "message": "Successfully followed user" if created else "Successfully unfollowed user"
        }

    def is_following(
        self,
        follower_id: int,
        following_id: int
    ) -> bool:
        """Проверка, подписан ли пользователь на другого пользователя"""
        return self.follows.is_following(follower_id, following_id)

