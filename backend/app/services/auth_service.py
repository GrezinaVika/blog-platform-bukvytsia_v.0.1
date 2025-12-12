from datetime import datetime, timezone, timedelta
from sqlalchemy.orm import Session
from app.config import settings
from app.exceptions import (
    ConflictError,
    NotFoundError,
    UnauthorizedError
)
from app.schemes.user import UserCreate, UserLogin, UserResponse
from app.services.base import BaseService
from app.utils.security import create_access_token, verify_token
from passlib.context import CryptContext


class AuthService(BaseService):
    """Сервис для аутентификации и авторизации"""
    
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

    @classmethod
    def create_access_token(cls, data: dict, expires_delta: timedelta = None) -> str:
        """Создание JWT токена"""
        return create_access_token(data, expires_delta)

    @classmethod
    def verify_password(cls, plain_password: str, hashed_password: str) -> bool:
        """Проверка пароля"""
        return cls.pwd_context.verify(plain_password, hashed_password)

    @classmethod
    def hash_password(cls, plain_password: str) -> str:
        """Хеширование пароля"""
        return cls.pwd_context.hash(plain_password)

    @classmethod
    def decode_token(cls, token: str) -> dict:
        """Декодирование JWT токена"""
        payload = verify_token(token)
        if payload is None:
            raise UnauthorizedError("Invalid or expired token")
        return payload

    def register_user(self, user_data: UserCreate) -> UserResponse:
        """Регистрация нового пользователя"""
        # Проверка существования пользователя
        existing_user = self.users.get_by_email(user_data.email)
        if existing_user:
            raise ConflictError(f"User with email {user_data.email} already exists")
        
        # Создание пользователя через репозиторий
        user = self.users.create(user_data)
        return UserResponse.model_validate(user)

    def login_user(self, user_data: UserLogin) -> dict:
        """Вход пользователя и получение токена"""
        user = self.users.get_by_email(user_data.email)
        if not user:
            raise UnauthorizedError("Incorrect email or password")
        
        if not self.verify_password(user_data.password, user.password_hash):
            raise UnauthorizedError("Incorrect email or password")
        
        # Создание токена
        from datetime import timedelta
        access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
        access_token = self.create_access_token(
            data={"sub": user.id},
            expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer"
        }

    def get_current_user(self, token: str):
        """Получение текущего пользователя по токену"""
        payload = self.decode_token(token)
        user_id = payload.get("sub")
        if user_id is None:
            raise UnauthorizedError("Invalid token payload")
        
        try:
            user = self.users.get_by_id(user_id)
            return user
        except NotFoundError:
            raise UnauthorizedError("User not found")

