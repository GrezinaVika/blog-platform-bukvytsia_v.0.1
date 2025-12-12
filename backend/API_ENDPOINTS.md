# API Endpoints - Полный список

## Базовый URL
```
http://localhost:8000
```

## Аутентификация (`/api/auth`)

### POST /api/auth/register
Регистрация нового пользователя

**Тело запроса:**
```json
{
  "name": "Иван Петров",
  "email": "ivan@example.com",
  "password": "123456",
  "bio": "Писатель и разработчик",
  "avatar": "👨‍💼"
}
```

**Ответ:** `201 Created`
```json
{
  "id": 1,
  "name": "Иван Петров",
  "email": "ivan@example.com",
  "bio": "Писатель и разработчик",
  "avatar": "👨‍💼",
  "created_at": "2024-01-01T00:00:00"
}
```

### POST /api/auth/login
Вход и получение токена

**Тело запроса:**
```json
{
  "email": "ivan@example.com",
  "password": "123456"
}
```

**Ответ:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### GET /api/auth/me
Получить информацию о текущем пользователе

**Требует аутентификации:** Да

**Ответ:** `200 OK`
```json
{
  "id": 1,
  "name": "Иван Петров",
  "email": "ivan@example.com",
  "bio": "Писатель и разработчик",
  "avatar": "👨‍💼",
  "created_at": "2024-01-01T00:00:00"
}
```

---

## Пользователи (`/api/users`)

### GET /api/users
Получить список пользователей

**Параметры запроса:**
- `skip` (int, default: 0) - пропустить N записей
- `limit` (int, default: 100, max: 100) - количество записей
- `search` (string, optional) - поиск по имени или email

**Ответ:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Иван Петров",
    "email": "ivan@example.com",
    "bio": "Писатель",
    "avatar": "👨‍💼",
    "created_at": "2024-01-01T00:00:00"
  }
]
```

### GET /api/users/{user_id}
Получить пользователя по ID

**Ответ:** `200 OK`
```json
{
  "id": 1,
  "name": "Иван Петров",
  "email": "ivan@example.com",
  "bio": "Писатель",
  "avatar": "👨‍💼",
  "created_at": "2024-01-01T00:00:00"
}
```

### PUT /api/users/me
Обновить профиль текущего пользователя

**Требует аутентификации:** Да

**Тело запроса:**
```json
{
  "name": "Новое имя",
  "bio": "Новая биография",
  "avatar": "😊"
}
```

**Ответ:** `200 OK` - обновленный пользователь

### GET /api/users/me/following
Получить список подписок текущего пользователя

**Требует аутентификации:** Да

**Ответ:** `200 OK` - массив пользователей

### GET /api/users/me/followers
Получить список подписчиков текущего пользователя

**Требует аутентификации:** Да

**Ответ:** `200 OK` - массив пользователей

### POST /api/users/{user_id}/follow
Подписаться на пользователя

**Требует аутентификации:** Да

**Ответ:** `201 Created`
```json
{
  "message": "Successfully followed user",
  "follow_id": 1
}
```

### DELETE /api/users/{user_id}/follow
Отписаться от пользователя

**Требует аутентификации:** Да

**Ответ:** `200 OK`
```json
{
  "message": "Successfully unfollowed user"
}
```

### POST /api/users/{user_id}/toggle-follow
Переключить подписку (подписаться/отписаться)

**Требует аутентификации:** Да

**Ответ:** `200 OK`
```json
{
  "message": "Successfully followed user",
  "following": true
}
```

---

## Посты (`/api/posts`)

### GET /api/posts
Получить все посты

**Параметры запроса:**
- `skip` (int, default: 0)
- `limit` (int, default: 100, max: 100)

**Ответ:** `200 OK` - массив постов

### GET /api/posts/feed
Получить ленту (посты текущего пользователя и подписок)

**Требует аутентификации:** Да

**Параметры запроса:**
- `skip` (int, default: 0)
- `limit` (int, default: 100, max: 100)

**Ответ:** `200 OK` - массив постов

### GET /api/posts/{post_id}
Получить пост по ID

**Ответ:** `200 OK`
```json
{
  "id": 1,
  "author_id": 1,
  "title": "Заголовок поста",
  "content": "Содержание поста",
  "image": null,
  "created_at": "2024-01-01T00:00:00",
  "author": {
    "id": 1,
    "name": "Иван Петров",
    "email": "ivan@example.com"
  },
  "comments": [],
  "likes": []
}
```

### GET /api/posts/user/{user_id}
Получить посты пользователя

**Параметры запроса:**
- `skip` (int, default: 0)
- `limit` (int, default: 100, max: 100)

**Ответ:** `200 OK` - массив постов

### POST /api/posts
Создать новый пост

**Требует аутентификации:** Да

**Тело запроса:**
```json
{
  "title": "Заголовок поста",
  "content": "Содержание поста",
  "image": "data:image/svg+xml,..."
}
```

**Ответ:** `201 Created` - созданный пост

### PUT /api/posts/{post_id}
Обновить пост

**Требует аутентификации:** Да (только автор)

**Тело запроса:**
```json
{
  "title": "Новый заголовок",
  "content": "Новое содержание",
  "image": null
}
```

**Ответ:** `200 OK` - обновленный пост

### DELETE /api/posts/{post_id}
Удалить пост

**Требует аутентификации:** Да (только автор)

**Ответ:** `200 OK`
```json
{
  "message": "Post deleted successfully"
}
```

### POST /api/posts/{post_id}/like
Поставить/убрать лайк на пост

**Требует аутентификации:** Да

**Ответ:** `200 OK`
```json
{
  "message": "Post liked",
  "liked": true
}
```

---

## Комментарии (`/api/comments`)

### GET /api/comments/post/{post_id}
Получить комментарии к посту

**Параметры запроса:**
- `skip` (int, default: 0)
- `limit` (int, default: 100, max: 100)

**Ответ:** `200 OK` - массив комментариев

### POST /api/comments/post/{post_id}
Создать комментарий к посту

**Требует аутентификации:** Да

**Тело запроса:**
```json
{
  "text": "Текст комментария"
}
```

**Ответ:** `201 Created`
```json
{
  "id": 1,
  "post_id": 1,
  "author_id": 1,
  "text": "Текст комментария",
  "created_at": "2024-01-01T00:00:00",
  "author": {
    "id": 1,
    "name": "Иван Петров"
  }
}
```

### DELETE /api/comments/{comment_id}
Удалить комментарий

**Требует аутентификации:** Да (только автор)

**Ответ:** `200 OK`
```json
{
  "message": "Comment deleted successfully"
}
```

---

## Коды ошибок

- `400 Bad Request` - Неверный запрос
- `401 Unauthorized` - Требуется аутентификация
- `403 Forbidden` - Нет доступа
- `404 Not Found` - Ресурс не найден
- `409 Conflict` - Конфликт (например, дубликат)
- `422 Unprocessable Entity` - Ошибка валидации

## Аутентификация

Все защищенные endpoints требуют заголовок:
```
Authorization: Bearer <access_token>
```

Токен получается при входе через `/api/auth/login`.

