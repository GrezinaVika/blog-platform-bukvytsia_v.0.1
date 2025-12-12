"""
Скрипт для инициализации базы данных с тестовыми данными
"""
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models import User, Post, Comment, Like, Follow
from app.repositories import UserRepository
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Создаем таблицы
Base.metadata.create_all(bind=engine)

# Тестовые данные
SEED_USERS = [
    {
        "name": "Иван Петров",
        "email": "ivan@example.com",
        "password": "123456",
        "bio": "Писатель и разработчик. Люблю создавать истории.",
        "avatar": "👨‍💼",
    },
    {
        "name": "Мария Сидорова",
        "email": "maria@example.com",
        "password": "123456",
        "bio": "Литературный критик и блогер. Обожаю хорошие книги.",
        "avatar": "👩‍💻",
    },
    {
        "name": "Алексей Морозов",
        "email": "alex@example.com",
        "password": "123456",
        "bio": "Журналист и фотограф. Путешествую по миру.",
        "avatar": "📷",
    },
    {
        "name": "Елена Васильева",
        "email": "elena@example.com",
        "password": "123456",
        "bio": "Поэтесса и переводчица. Вдохновляюсь природой.",
        "avatar": "✍️",
    },
    {
        "name": "Даниил Козлов",
        "email": "danilo@example.com",
        "password": "123456",
        "bio": "Научный блогер. Пишу о науке и технологиях.",
        "avatar": "🔬",
    },
    {
        "name": "Софья Краснова",
        "email": "sophia@example.com",
        "password": "123456",
        "bio": "Фантастика и фэнтези. Автор нескольких романов.",
        "avatar": "✨",
    },
]

SEED_POSTS = [
    {
        "author_email": "ivan@example.com",
        "title": "Начало моего пути как блогера",
        "content": "Здравствуйте! Это мой первый пост на платформе Буквица. Я рад поделиться с вами своими мыслями о литературе, программировании и жизни в целом. Надеюсь, вам понравятся мои истории и размышления. Добро пожаловать в мой блог!",
        "image": None,
    },
    {
        "author_email": "maria@example.com",
        "title": "Как писать вдохновляющие истории",
        "content": "Каждая хорошая история начинается с идеи. Самое важное - найти то, что действительно вас волнует. Потом нужно создать персонажей, которые читатели полюбят и запомнят. История должна иметь начало, развитие и конец, но не всегда в таком порядке...",
        "image": None,
    },
    {
        "author_email": "alex@example.com",
        "title": "Мое путешествие в Японию",
        "content": "Япония - это страна контрастов. Древние храмы соседствуют с ультрасовременными небоскребами. Я побывал в Киото, Токио, Осаке. Каждый город имеет свой характер и историю. Народ очень дружелюбный и любопытный...",
        "image": None,
    },
]


def init_db():
    db: Session = SessionLocal()
    try:
        user_repo = UserRepository(db)
        
        # Создаем пользователей
        users = {}
        for user_data in SEED_USERS:
            # Проверяем, существует ли пользователь
            existing_user = user_repo.get_by_email(user_data["email"])
            if not existing_user:
                from app.schemes.user import UserCreate
                user_create = UserCreate(**user_data)
                user = user_repo.create(user_create)
                users[user_data["email"]] = user
                print(f"✓ Создан пользователь: {user.name}")
            else:
                users[user_data["email"]] = existing_user
                print(f"→ Пользователь уже существует: {existing_user.name}")
        
        # Создаем посты
        for post_data in SEED_POSTS:
            author = users.get(post_data["author_email"])
            if author:
                from app.schemes.post import PostCreate
                from app.repositories import PostRepository
                post_repo = PostRepository(db)
                post_create = PostCreate(
                    title=post_data["title"],
                    content=post_data["content"],
                    image=post_data["image"]
                )
                post = post_repo.create(author.id, post_create)
                print(f"✓ Создан пост: {post.title}")
        
        # Создаем подписки (каждый подписан на всех остальных)
        from app.repositories import FollowRepository
        follow_repo = FollowRepository(db)
        user_list = list(users.values())
        for i, user in enumerate(user_list):
            for other_user in user_list:
                if user.id != other_user.id:
                    if not follow_repo.is_following(user.id, other_user.id):
                        try:
                            follow_repo.create(user.id, other_user.id)
                            print(f"✓ {user.name} подписался на {other_user.name}")
                        except Exception as e:
                            pass  # Игнорируем ошибки дубликатов
        
        print("\n✓ База данных инициализирована успешно!")
        
    except Exception as e:
        print(f"✗ Ошибка при инициализации: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    init_db()

