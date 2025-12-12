# Структура проекта Буквица API

## Обзор

FastAPI бэкенд для блог-платформы Буквица с полной архитектурой:
- Модели данных (SQLAlchemy)
- Схемы валидации (Pydantic)
- Репозитории для работы с БД
- Кастомные исключения
- API endpoints (роутеры)

## Структура папок

```
backend/
├── app/
│   ├── models/              # SQLAlchemy модели
│   │   ├── user.py         # Модель пользователя
│   │   ├── post.py         # Модель поста
│   │   ├── comment.py      # Модель комментария
│   │   ├── like.py         # Модель лайка
│   │   └── follow.py       # Модель подписки
│   │
│   ├── schemes/            # Pydantic схемы
│   │   ├── user.py         # Схемы пользователя
│   │   ├── post.py         # Схемы поста
│   │   ├── comment.py      # Схемы комментария
│   │   ├── like.py         # Схемы лайка
│   │   ├── follow.py       # Схемы подписки
│   │   └── token.py        # Схемы токена
│   │
│   ├── repositories/      # Репозитории (паттерн Repository)
│   │   ├── user_repository.py
│   │   ├── post_repository.py
│   │   ├── comment_repository.py
│   │   ├── like_repository.py
│   │   └── follow_repository.py
│   │
│   ├── exceptions/         # Кастомные исключения
│   │   └── custom_exceptions.py
│   │
│   ├── routers/            # API endpoints
│   │   ├── auth.py         # Аутентификация
│   │   ├── users.py        # Пользователи
│   │   ├── posts.py        # Посты
│   │   └── comments.py     # Комментарии
│   │
│   ├── utils/              # Утилиты
│   │   └── security.py     # JWT токены, безопасность
│   │
│   ├── config.py           # Конфигурация
│   ├── database.py         # Настройка БД
│   └── dependencies.py     # FastAPI зависимости
│
├── main.py                 # Точка входа
├── init_db.py              # Скрипт инициализации БД
├── requirements.txt        # Зависимости Python
├── api-example.js          # Пример использования API на JS
├── README.md               # Документация
├── API_ENDPOINTS.md        # Список всех endpoints
└── .gitignore             # Git ignore файл
```

## Архитектура

### Модели (Models)
SQLAlchemy ORM модели для работы с базой данных:
- `User` - пользователи
- `Post` - посты
- `Comment` - комментарии
- `Like` - лайки
- `Follow` - подписки

### Схемы (Schemes)
Pydantic схемы для валидации данных:
- `*Create` - для создания
- `*Update` - для обновления
- `*Response` - для ответов API

### Репозитории (Repositories)
Паттерн Repository для абстракции работы с БД:
- Инкапсулируют логику работы с данными
- Обрабатывают исключения
- Возвращают модели SQLAlchemy

### Исключения (Exceptions)
Кастомные исключения:
- `NotFoundError` - ресурс не найден
- `ValidationError` - ошибка валидации
- `UnauthorizedError` - не авторизован
- `ConflictError` - конфликт (дубликат)
- `ForbiddenError` - нет доступа

### Роутеры (Routers)
API endpoints, организованные по функциональности:
- `auth.py` - регистрация, вход, получение текущего пользователя
- `users.py` - управление пользователями, подписки
- `posts.py` - управление постами, лента, лайки
- `comments.py` - управление комментариями

## Поток данных

1. **Запрос** → FastAPI роутер
2. **Валидация** → Pydantic схемы
3. **Бизнес-логика** → Репозитории
4. **Доступ к данным** → SQLAlchemy модели
5. **Ответ** → Pydantic схемы → JSON

## Безопасность

- JWT токены для аутентификации
- Хеширование паролей (bcrypt)
- Проверка прав доступа (только автор может редактировать/удалять свои посты/комментарии)
- CORS настройки

## База данных

По умолчанию используется SQLite. Можно изменить на PostgreSQL, MySQL и т.д. через `DATABASE_URL` в конфигурации.

## Зависимости

Основные библиотеки:
- `fastapi` - веб-фреймворк
- `sqlalchemy` - ORM
- `pydantic` - валидация данных
- `pyjwt` - JWT токены
- `passlib` + `bcrypt` - хеширование паролей
- `uvicorn` - ASGI сервер
- `jinja2` - шаблонизатор для веб-страниц

## Расширение

Для добавления новой функциональности:

1. Создать модель в `app/models/`
2. Создать схемы в `app/schemes/`
3. Создать репозиторий в `app/repositories/`
4. Создать роутер в `app/routers/`
5. Подключить роутер в `main.py`

