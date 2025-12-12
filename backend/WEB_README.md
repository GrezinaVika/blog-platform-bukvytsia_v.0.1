# Веб-интерфейс Буквица на FastAPI

## Описание

Все React компоненты переделаны на серверный рендеринг с использованием FastAPI и Jinja2 шаблонов.

## Структура

```
backend/
├── app/
│   ├── templates/          # Jinja2 шаблоны
│   │   ├── base.html      # Базовый шаблон
│   │   ├── login.html     # Страница входа/регистрации
│   │   ├── dashboard.html # Главная панель
│   │   ├── feed.html      # Лента постов
│   │   ├── post_card.html # Карточка поста
│   │   ├── profile.html   # Профиль пользователя
│   │   ├── friends.html    # Список друзей
│   │   ├── create_post.html # Создание поста
│   │   └── edit_profile.html # Редактирование профиля
│   ├── routers/
│   │   └── web.py         # Веб-роутеры (HTML страницы)
│   └── ...
├── static/                 # Статические файлы
│   └── styles/            # CSS файлы
└── main.py                # Точка входа
```

## Запуск

1. Установите зависимости:
```bash
pip install -r requirements.txt
```

2. Инициализируйте БД:
```bash
python init_db.py
```

3. Запустите сервер:
```bash
uvicorn main:app --reload
```

4. Откройте в браузере: `http://localhost:8000`

## Маршруты

- `/` - Главная (редирект на /dashboard или /login)
- `/login` - Страница входа/регистрации
- `/dashboard` - Главная панель (параметр `?tab=feed|profile|friends`)
- `/create-post` - Создание поста
- `/edit-profile` - Редактирование профиля
- `/post/{id}/like` - Лайк поста (POST)
- `/post/{id}/comment` - Комментарий к посту (POST)
- `/user/{id}/follow` - Подписка на пользователя (POST)
- `/post/{id}/delete` - Удаление поста (POST)
- `/logout` - Выход

## Аутентификация

Аутентификация работает через cookies. После успешного входа/регистрации устанавливается cookie `access_token` с JWT токеном.

## Статические файлы

CSS файлы должны быть скопированы в `backend/static/styles/`:
- `globals.css` - глобальные стили
- `styles.css` - дополнительные стили

## API

API endpoints остались доступны по префиксу `/api/`:
- `/api/auth/*` - Аутентификация
- `/api/users/*` - Пользователи
- `/api/posts/*` - Посты
- `/api/comments/*` - Комментарии

Документация API: `http://localhost:8000/docs`

