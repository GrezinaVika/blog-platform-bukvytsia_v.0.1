from sqlalchemy.orm import Session
from typing import List
from app.schemes.user import UserUpdate, UserResponse
from app.exceptions import NotFoundError, ValidationError, ForbiddenError
from app.services.base import BaseService
from app.models.user import User


class UserService(BaseService):
    """Сервис для работы с пользователями"""
    
    def get_users(
        self,
        skip: int = 0,
        limit: int = 100,
        search: str = None
    ) -> List[UserResponse]:
        """Получение списка пользователей с опциональным поиском"""
        if search:
            users = self.users.search(search, skip=skip, limit=limit)
        else:
            users = self.users.get_all(skip=skip, limit=limit)
        
        return [UserResponse.model_validate(user) for user in users]

    def get_user_by_id(self, user_id: int) -> UserResponse:
        """Получение пользователя по ID"""
        user = self.users.get_by_id(user_id)
        return UserResponse.model_validate(user)

    def update_user(
        self,
        user_id: int,
        user_data: UserUpdate,
        current_user_id: int
    ) -> UserResponse:
        """Обновление профиля пользователя"""
        # Проверка прав доступа
        if user_id != current_user_id:
            raise ForbiddenError("You can only update your own profile")
        
        updated_user = self.users.update(user_id, user_data)
        return UserResponse.model_validate(updated_user)

    def get_following(self, user_id: int) -> List[UserResponse]:
        """Получение списка пользователей, на которых подписан текущий пользователь"""
        following_ids = self.follows.get_following_ids(user_id)
        users = [self.users.get_by_id(following_id) for following_id in following_ids]
        return [UserResponse.model_validate(user) for user in users]

    def get_followers(self, user_id: int) -> List[UserResponse]:
        """Получение списка подписчиков пользователя"""
        followers_ids = self.follows.get_followers_ids(user_id)
        users = [self.users.get_by_id(follower_id) for follower_id in followers_ids]
        return [UserResponse.model_validate(user) for user in users]

