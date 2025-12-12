# Изменения для упрощенной версии

## Что было изменено

### 1. Замена библиотеки для JWT токенов

**Было:** `python-jose[cryptography]`  
**Стало:** `pyjwt` (PyJWT)

**Изменения в коде:**
- `backend/app/utils/security.py` - заменен импорт с `jose` на `jwt`
- Обновлена обработка ошибок: `JWTError` → `jwt.ExpiredSignatureError` и `jwt.InvalidTokenError`

### 2. Обновлен requirements.txt

Создан упрощенный `requirements.txt` с только необходимыми библиотеками из списка пользователя:

```txt
fastapi==0.120.4
uvicorn==0.38.0
sqlalchemy==2.0.44
pydantic==2.12.3
pydantic-settings==2.11.0
pyjwt==2.10.1
passlib==1.7.4
bcrypt==4.0.1
jinja2==3.1.6
python-multipart==0.0.20
python-dotenv==1.2.1
alembic==1.17.1
```

### 3. Обновлена документация

- `STRUCTURE.md` - обновлена информация о зависимостях
- Создан `SIMPLE_SETUP.md` - инструкция по упрощенной установке

## Преимущества упрощенной версии

1. **Меньше зависимостей** - убраны лишние библиотеки
2. **PyJWT вместо python-jose** - более популярная и простая библиотека
3. **Стандартные библиотеки** - все из списка пользователя
4. **Проще установка** - нет необходимости в cryptography (опциональной зависимости)

## Установка

```bash
cd backend
pip install -r requirements.txt
python init_db.py
uvicorn main:app --reload
```

## Совместимость

Все изменения обратно совместимы. API работает точно так же, изменилась только внутренняя реализация работы с JWT токенами.

