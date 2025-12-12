# Руководство по миграции структуры проекта

Проект был переделан под новую структуру. Основные изменения:

## Новая структура

```
blog-platform-bukvytsia/
├── app/
│   ├── api/              # API роутеры (было routers/)
│   ├── database/         # База данных (было database.py)
│   ├── exceptions/       # Исключения
│   ├── models/           # SQLAlchemy модели
│   ├── repositories/     # Репозитории
│   ├── schemes/          # Pydantic схемы
│   ├── services/         # Бизнес-логика
│   ├── static/           # Статические файлы
│   ├── templates/        # Jinja2 шаблоны
│   ├── utils/            # Утилиты
│   ├── config.py         # Конфигурация
│   └── dependencies.py   # FastAPI зависимости
├── migrations/           # Alembic миграции (новое)
├── tests/                # Тесты (новое)
├── main.py              # Точка входа (перемещено из backend/)
├── pyproject.toml       # Конфигурация проекта (новое)
└── alembic.ini          # Конфигурация Alembic (новое)
```

## Что нужно сделать вручную

Если файлы не скопировались автоматически, выполните:

```bash
# Скопируйте все файлы из backend/app в app/
# Исключая routers/ (уже переименовано в api/) и database.py (уже создан database/__init__.py)

# Windows PowerShell:
robocopy backend\app app /E /XD routers /XF database.py

# Затем скопируйте routers в api:
robocopy backend\app\routers app\api /E

# Скопируйте static:
robocopy backend\static app\static /E
```

## Изменения в импортах

Все импорты остаются прежними, так как:
- `from app.database import ...` работает (database/__init__.py экспортирует все)
- `from app.routers import ...` нужно заменить на `from app.api import ...`

## Запуск

```bash
# Установка зависимостей
pip install -r requirements.txt

# Инициализация БД
python -c "from app.database import engine, Base; from app.models import *; Base.metadata.create_all(bind=engine)"

# Запуск сервера
uvicorn main:app --reload
```

## Проверка структуры

Убедитесь, что в папке `app/` есть все необходимые подпапки:
- api/ (с файлами auth.py, users.py, posts.py, comments.py, web.py)
- database/ (с __init__.py)
- models/ (со всеми моделями)
- repositories/ (со всеми репозиториями)
- schemes/ (со всеми схемами)
- services/ (со всеми сервисами)
- exceptions/ (с исключениями)
- utils/ (с утилитами)
- templates/ (с HTML шаблонами)
- static/ (со статическими файлами)

