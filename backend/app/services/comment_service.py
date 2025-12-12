from sqlalchemy.orm import Session
from typing import List
from app.schemes.comment import CommentCreate, CommentResponse
from app.exceptions import NotFoundError, ForbiddenError
from app.services.base import BaseService


class CommentService(BaseService):
    """Сервис для работы с комментариями"""
    
    def get_post_comments(
        self,
        post_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[CommentResponse]:
        """Получение комментариев к посту"""
        # Проверка существования поста
        self.posts.get_by_id(post_id)
        
        comments = self.comments.get_by_post(post_id, skip=skip, limit=limit)
        return [CommentResponse.model_validate(comment) for comment in comments]

    def create_comment(
        self,
        author_id: int,
        post_id: int,
        comment_data: CommentCreate
    ) -> CommentResponse:
        """Создание комментария к посту"""
        # Проверка существования поста
        self.posts.get_by_id(post_id)
        
        # Валидация данных
        if not comment_data.text or not comment_data.text.strip():
            raise ValueError("Comment text cannot be empty")
        
        comment = self.comments.create(author_id, post_id, comment_data)
        return CommentResponse.model_validate(comment)

    def delete_comment(
        self,
        comment_id: int,
        author_id: int
    ) -> None:
        """Удаление комментария"""
        # Проверка прав доступа выполняется в репозитории
        self.comments.delete(comment_id, author_id)

