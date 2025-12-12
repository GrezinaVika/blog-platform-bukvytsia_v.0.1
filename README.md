# Буквица - Платформа для блогов

Проект переделан под новую структуру согласно современным стандартам.

## Структура проекта

```
blog-platform-bukvytsia/
├── app/
│   ├── api/              # API роутеры (endpoints)
│   ├── database/         # Настройка базы данных
│   ├── exceptions/       # Кастомные исключения
│   ├── models/           # SQLAlchemy модели
│   ├── repositories/     # Репозитории для работы с БД
│   ├── schemes/          # Pydantic схемы
│   ├── services/         # Бизнес-логика
│   ├── static/           # Статические файлы (CSS, JS)
│   ├── templates/        # Jinja2 шаблоны
│   ├── utils/            # Утилиты
│   ├── config.py         # Конфигурация
│   └── dependencies.py   # FastAPI зависимости
├── migrations/           # Alembic миграции
├── tests/                # Тесты
├── main.py              # Точка входа приложения
├── pyproject.toml       # Конфигурация проекта
└── alembic.ini          # Конфигурация Alembic
```

## Установка

### 1. Установка зависимостей

```bash
pip install -r requirements.txt
```

Или используя pyproject.toml:
```bash
pip install -e .
```

### 2. Инициализация базы данных

```bash
# Создание таблиц напрямую
python -c "from app.database import engine, Base; from app.models import *; Base.metadata.create_all(bind=engine)"

# Или через Alembic
alembic upgrade head
```

### 3. Запуск сервера

```bash
uvicorn main:app --reload
```

Сервер будет доступен по адресу: `http://localhost:8000`

## Основные изменения структуры

1. **`routers/` → `api/`** - переименована папка с роутерами
2. **`database.py` → `database/__init__.py`** - база данных вынесена в отдельную папку
3. **`main.py` в корне** - точка входа перемещена в корень проекта
4. **`pyproject.toml`** - добавлен файл конфигурации проекта
5. **`migrations/`** - добавлена поддержка Alembic миграций
6. **`tests/`** - добавлена папка для тестов

## API Endpoints

- **Документация**: http://localhost:8000/docs
- **API**: http://localhost:8000/api
- **Веб-интерфейс**: http://localhost:8000

## Миграции базы данных

```bash
# Создать новую миграцию
alembic revision --autogenerate -m "описание изменений"

# Применить миграции
alembic upgrade head

# Откатить миграцию
alembic downgrade -1
```

## Тестирование

```bash
pytest tests/
```

## Конфигурация

Создайте файл `.env` в корне проекта:

```env
DATABASE_URL=sqlite:///./blog_platform.db
SECRET_KEY=your-secret-key-change-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

