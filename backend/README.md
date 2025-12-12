# Буквица API - FastAPI Backend

Backend API для блог-платформы Буквица, написанный на FastAPI.

## Структура проекта

```
backend/
├── app/
│   ├── models/          # SQLAlchemy модели
│   ├── schemes/         # Pydantic схемы для валидации
│   ├── repositories/    # Репозитории для работы с БД
│   ├── exceptions/      # Кастомные исключения
│   ├── routers/         # API роутеры (endpoints)
│   ├── utils/           # Утилиты (безопасность, токены)
│   ├── config.py        # Конфигурация
│   ├── database.py      # Настройка БД
│   └── dependencies.py  # Зависимости FastAPI
├── main.py              # Точка входа приложения
└── requirements.txt     # Зависимости Python
```

## Установка

1. Создайте виртуальное окружение:
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# или
venv\Scripts\activate  # Windows
```

2. Установите зависимости:
```bash
pip install -r requirements.txt
```

## Запуск

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

API будет доступен по адресу: http://localhost:8000

Документация Swagger: http://localhost:8000/docs
Документация ReDoc: http://localhost:8000/redoc

## API Endpoints

### Аутентификация (`/api/auth`)

- `POST /api/auth/register` - Регистрация нового пользователя
- `POST /api/auth/login` - Вход и получение токена
- `GET /api/auth/me` - Получить информацию о текущем пользователе

### Пользователи (`/api/users`)

- `GET /api/users` - Получить список пользователей (с поиском)
- `GET /api/users/{user_id}` - Получить пользователя по ID
- `PUT /api/users/me` - Обновить профиль текущего пользователя
- `GET /api/users/me/following` - Получить список подписок
- `GET /api/users/me/followers` - Получить список подписчиков
- `POST /api/users/{user_id}/follow` - Подписаться на пользователя
- `DELETE /api/users/{user_id}/follow` - Отписаться от пользователя
- `POST /api/users/{user_id}/toggle-follow` - Переключить подписку

### Посты (`/api/posts`)

- `GET /api/posts` - Получить все посты
- `GET /api/posts/feed` - Получить ленту (посты пользователя и подписок)
- `GET /api/posts/{post_id}` - Получить пост по ID
- `GET /api/posts/user/{user_id}` - Получить посты пользователя
- `POST /api/posts` - Создать новый пост
- `PUT /api/posts/{post_id}` - Обновить пост
- `DELETE /api/posts/{post_id}` - Удалить пост
- `POST /api/posts/{post_id}/like` - Поставить/убрать лайк

### Комментарии (`/api/comments`)

- `GET /api/comments/post/{post_id}` - Получить комментарии к посту
- `POST /api/comments/post/{post_id}` - Создать комментарий
- `DELETE /api/comments/{comment_id}` - Удалить комментарий

## Модели данных

### User (Пользователь)
- id: int
- name: str
- email: str (уникальный)
- password_hash: str
- bio: str (опционально)
- avatar: str (эмодзи, опционально)
- created_at: datetime

### Post (Пост)
- id: int
- author_id: int (FK -> User)
- title: str
- content: str
- image: str (опционально)
- created_at: datetime

### Comment (Комментарий)
- id: int
- post_id: int (FK -> Post)
- author_id: int (FK -> User)
- text: str
- created_at: datetime

### Like (Лайк)
- id: int
- post_id: int (FK -> Post)
- user_id: int (FK -> User)
- created_at: datetime

### Follow (Подписка)
- id: int
- follower_id: int (FK -> User)
- following_id: int (FK -> User)
- created_at: datetime

## Аутентификация

API использует JWT токены для аутентификации. После успешного входа (`/api/auth/login`), токен нужно передавать в заголовке:

```
Authorization: Bearer <your_token>
```

## Примеры использования

### Регистрация
```bash
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Иван Петров",
    "email": "ivan@example.com",
    "password": "123456",
    "bio": "Писатель",
    "avatar": "👨‍💼"
  }'
```

### Вход
```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ivan@example.com",
    "password": "123456"
  }'
```

### Создание поста
```bash
curl -X POST "http://localhost:8000/api/posts" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Мой первый пост",
    "content": "Содержание поста...",
    "image": "data:image/svg+xml,..."
  }'
```

## База данных

По умолчанию используется SQLite (`blog_platform.db`). Для изменения БД отредактируйте `app/config.py` или создайте файл `.env`:

```
DATABASE_URL=sqlite:///./blog_platform.db
```

## Конфигурация

Настройки находятся в `app/config.py`. Можно переопределить через переменные окружения или файл `.env`:

- `DATABASE_URL` - URL базы данных
- `SECRET_KEY` - Секретный ключ для JWT
- `ACCESS_TOKEN_EXPIRE_MINUTES` - Время жизни токена
- `CORS_ORIGINS` - Разрешенные источники для CORS

