from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.models.user import User
from app.schemes.user import UserCreate, UserUpdate
from app.exceptions import NotFoundError, ConflictError
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UserRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, user_id: int) -> User:
        user = self.db.query(User).filter(User.id == user_id).first()
        if not user:
            raise NotFoundError(f"User with id {user_id} not found")
        return user

    def get_by_email(self, email: str) -> User | None:
        return self.db.query(User).filter(User.email == email).first()

    def get_all(self, skip: int = 0, limit: int = 100) -> list[User]:
        return self.db.query(User).offset(skip).limit(limit).all()

    def search(self, query: str, skip: int = 0, limit: int = 100) -> list[User]:
        return (
            self.db.query(User)
            .filter(
                or_(
                    User.name.ilike(f"%{query}%"),
                    User.email.ilike(f"%{query}%")
                )
            )
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create(self, user_data: UserCreate) -> User:
        # Check if user with email already exists
        existing_user = self.get_by_email(user_data.email)
        if existing_user:
            raise ConflictError(f"User with email {user_data.email} already exists")

        # Hash password
        password_hash = pwd_context.hash(user_data.password)

        user = User(
            name=user_data.name,
            email=user_data.email,
            password_hash=password_hash,
            bio=user_data.bio,
            avatar=user_data.avatar or "👤"
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def update(self, user_id: int, user_data: UserUpdate) -> User:
        user = self.get_by_id(user_id)
        
        if user_data.name is not None:
            user.name = user_data.name
        if user_data.bio is not None:
            user.bio = user_data.bio
        if user_data.avatar is not None:
            user.avatar = user_data.avatar

        self.db.commit()
        self.db.refresh(user)
        return user

    def delete(self, user_id: int) -> None:
        user = self.get_by_id(user_id)
        self.db.delete(user)
        self.db.commit()

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        return pwd_context.verify(plain_password, hashed_password)

