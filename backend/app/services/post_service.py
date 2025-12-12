from sqlalchemy.orm import Session
from typing import List
from app.schemes.post import PostCreate, PostUpdate, PostResponse
from app.exceptions import NotFoundError, ForbiddenError
from app.services.base import BaseService


class PostService(BaseService):
    """Сервис для работы с постами"""
    
    def get_posts(
        self,
        skip: int = 0,
        limit: int = 100
    ) -> List[PostResponse]:
        """Получение всех постов"""
        posts = self.posts.get_all(skip=skip, limit=limit)
        return [PostResponse.model_validate(post) for post in posts]

    def get_feed(
        self,
        user_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[PostResponse]:
        """Получение ленты постов (текущий пользователь + подписки)"""
        following_ids = self.follows.get_following_ids(user_id)
        posts = self.posts.get_feed(user_id, following_ids, skip=skip, limit=limit)
        return [PostResponse.model_validate(post) for post in posts]

    def get_post_by_id(self, post_id: int) -> PostResponse:
        """Получение поста по ID"""
        post = self.posts.get_by_id(post_id)
        return PostResponse.model_validate(post)

    def get_user_posts(
        self,
        user_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[PostResponse]:
        """Получение постов пользователя"""
        # Проверка существования пользователя
        self.users.get_by_id(user_id)
        
        posts = self.posts.get_by_author(user_id, skip=skip, limit=limit)
        return [PostResponse.model_validate(post) for post in posts]

    def create_post(
        self,
        author_id: int,
        post_data: PostCreate
    ) -> PostResponse:
        """Создание нового поста"""
        # Валидация данных (можно добавить дополнительные проверки)
        if not post_data.title or not post_data.title.strip():
            raise ValueError("Post title cannot be empty")
        if not post_data.content or not post_data.content.strip():
            raise ValueError("Post content cannot be empty")
        
        post = self.posts.create(author_id, post_data)
        return PostResponse.model_validate(post)

    def update_post(
        self,
        post_id: int,
        author_id: int,
        post_data: PostUpdate
    ) -> PostResponse:
        """Обновление поста"""
        # Проверка прав доступа выполняется в репозитории
        updated_post = self.posts.update(post_id, author_id, post_data)
        return PostResponse.model_validate(updated_post)

    def delete_post(
        self,
        post_id: int,
        author_id: int
    ) -> None:
        """Удаление поста"""
        # Проверка прав доступа выполняется в репозитории
        self.posts.delete(post_id, author_id)

