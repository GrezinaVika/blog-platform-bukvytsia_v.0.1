# Настройка веб-интерфейса

## Шаги для запуска

### 1. Установка зависимостей

```bash
cd backend
pip install -r requirements.txt
```

### 2. Копирование статических файлов

Скопируйте CSS файлы из корня проекта в `backend/static/styles/`:

```bash
# Windows PowerShell
Copy-Item "..\styles\globals.css" -Destination "static\styles\globals.css"
Copy-Item "..\styles.css" -Destination "static\styles.css"

# Linux/Mac
cp ../styles/globals.css static/styles/globals.css
cp ../styles.css static/styles.css
```

Или вручную скопируйте:
- `styles/globals.css` → `backend/static/styles/globals.css`
- `styles.css` → `backend/static/styles.css`

### 3. Инициализация базы данных

```bash
python init_db.py
```

### 4. Запуск сервера

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 5. Открыть в браузере

Перейдите на: `http://localhost:8000`

## Структура файлов

```
backend/
├── app/
│   ├── templates/          # HTML шаблоны (Jinja2)
│   │   ├── base.html
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   ├── feed.html
│   │   ├── post_card.html
│   │   ├── profile.html
│   │   ├── friends.html
│   │   ├── create_post.html
│   │   └── edit_profile.html
│   ├── routers/
│   │   └── web.py         # Веб-роутеры
│   └── ...
├── static/                # Статические файлы
│   ├── styles/
│   │   └── globals.css
│   └── styles.css
└── main.py
```

## Особенности

- **Серверный рендеринг**: Все страницы рендерятся на сервере с помощью Jinja2
- **Аутентификация через cookies**: JWT токены хранятся в cookies
- **Интеграция с API**: Веб-интерфейс использует те же репозитории и модели, что и API
- **Формы**: Все формы обрабатываются через POST запросы

## Тестовые аккаунты

После инициализации БД доступны тестовые аккаунты:
- Email: `ivan@example.com` - Пароль: `123456`
- Email: `maria@example.com` - Пароль: `123456`
- И другие (см. `init_db.py`)

## API и веб-интерфейс

- **Веб-интерфейс**: `http://localhost:8000/` (HTML страницы)
- **API документация**: `http://localhost:8000/docs` (Swagger UI)
- **API endpoints**: `http://localhost:8000/api/*` (JSON API)

Оба интерфейса работают с одной базой данных и используют одни и те же модели и репозитории.

