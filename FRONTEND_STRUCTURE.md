# Структура фронтенда - Буквица

## Переход с Next.js на чистый JavaScript

Проект переведен с Next.js/React на чистый JavaScript (ES6 модули).

## Новая структура

### Основные файлы:
- `index.html` - главный HTML файл (заменяет `app/layout.tsx` и `app/page.tsx`)
- `main.js` - точка входа приложения
- `lib/blog-platform.js` - главный класс приложения
- `lib/seed-data.js` - тестовые данные

### Компоненты (JavaScript классы):
- `components/login-form.js` - форма входа/регистрации
- `components/dashboard.js` - главная панель управления
- `components/feed.js` - лента постов (заглушка)
- `components/user-profile.js` - профиль пользователя (заглушка)
- `components/friends.js` - список друзей (заглушка)
- `components/create-post.js` - создание поста (заглушка)

## Запуск

### Вариант 1: Простой HTTP сервер
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Откройте в браузере: `http://localhost:8000`

### Вариант 2: Использовать существующий app.js
Если у вас уже есть рабочая версия на `app.js`, вы можете использовать её:
- Откройте `index.html` (старая версия)
- Или используйте новый `index.html` с `main.js`

## Старые файлы Next.js

Файлы `app/page.tsx` и `app/layout.tsx` больше не используются, но оставлены для совместимости. 
Вы можете их удалить, если используете только JavaScript версию.

## Интеграция с бэкендом

Для подключения к FastAPI бэкенду, используйте файл `backend/api-example.js` как пример.

Пример интеграции:
```javascript
import { auth, users, posts } from './backend/api-example.js';

// Вход
const token = await auth.login('ivan@example.com', '123456');

// Получить посты
const feed = await posts.getFeed();
```

## Стили

Стили остались без изменений:
- `styles/globals.css` - глобальные стили
- `styles.css` - дополнительные стили

## Примечания

- Все компоненты используют ES6 модули (`import/export`)
- Для работы требуется современный браузер с поддержкой ES6 модулей
- Для продакшена рекомендуется использовать сборщик (Webpack, Vite, Rollup)

