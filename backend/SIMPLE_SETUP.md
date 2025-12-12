# Упрощенная установка проекта Буквица

Этот проект использует только стандартные библиотеки из списка зависимостей, без дополнительных установок.

## Быстрый старт

### 1. Установка зависимостей

```bash
cd backend
pip install -r requirements.txt
```

Все необходимые библиотеки уже указаны в `requirements.txt`:
- FastAPI и Uvicorn для веб-сервера
- SQLAlchemy для работы с БД
- Pydantic для валидации
- PyJWT для JWT токенов (вместо python-jose)
- Passlib + bcrypt для хеширования паролей
- Jinja2 для шаблонов

### 2. Инициализация базы данных

```bash
python init_db.py
```

### 3. Запуск сервера

```bash
uvicorn main:app --reload
```

Сервер будет доступен по адресу: `http://localhost:8000`

## Что было упрощено

1. **JWT токены**: Заменен `python-jose` на `pyjwt` (PyJWT) - более простая и популярная библиотека
2. **Зависимости**: Убраны лишние библиотеки, оставлены только необходимые
3. **Код**: Упрощена обработка ошибок JWT в `app/utils/security.py`

## Структура зависимостей

```
fastapi==0.120.4          # Веб-фреймворк
uvicorn==0.38.0          # ASGI сервер
sqlalchemy==2.0.44       # ORM для БД
pydantic==2.12.3         # Валидация данных
pyjwt==2.10.1            # JWT токены (замена python-jose)
passlib==1.7.4           # Хеширование паролей
bcrypt==4.0.1            # Алгоритм хеширования
jinja2==3.1.6            # Шаблонизатор
python-multipart==0.0.20 # Загрузка файлов
python-dotenv==1.2.1     # Переменные окружения
```

## Использование

После запуска сервера:

- **API документация**: http://localhost:8000/docs
- **Веб-интерфейс**: http://localhost:8000
- **API endpoints**: http://localhost:8000/api

## Конфигурация

Создайте файл `.env` в папке `backend/` для настройки:

```env
DATABASE_URL=sqlite:///./blog_platform.db
SECRET_KEY=your-secret-key-change-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Или используйте значения по умолчанию из `app/config.py`.

