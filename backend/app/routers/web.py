from fastapi import APIRouter, Depends, Request, Form, File, UploadFile, HTTPException, status
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
import os
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.dependencies import get_current_user_optional
from app.repositories import (
    UserRepository, PostRepository, CommentRepository, 
    LikeRepository, FollowRepository
)
from app.models.user import User
from app.exceptions import NotFoundError, ForbiddenError, ConflictError
import base64

router = APIRouter()
# Get templates directory relative to this file
templates_dir = os.path.join(os.path.dirname(__file__), "..", "templates")
templates = Jinja2Templates(directory=templates_dir)


@router.get("/", response_class=HTMLResponse)
async def root(request: Request, db: Session = Depends(get_db)):
    """Главная страница - редирект на дашборд или логин"""
    current_user = await get_current_user_optional(request, db)
    if current_user:
        return RedirectResponse(url="/dashboard", status_code=status.HTTP_302_FOUND)
    return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)


@router.get("/login", response_class=HTMLResponse)
async def login_page(request: Request, error: Optional[str] = None):
    """Страница входа/регистрации"""
    return templates.TemplateResponse(
        "login.html",
        {"request": request, "error": error}
    )


@router.post("/login", response_class=HTMLResponse)
async def auth_login(
    request: Request,
    email: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db)
):
    """Обработка входа"""
    user_repo = UserRepository(db)
    user = user_repo.get_by_email(email)
    
    if not user or not user_repo.verify_password(password, user.password_hash):
        return templates.TemplateResponse(
            "login.html",
            {"request": request, "error": "Неверный email или пароль", "email": email}
        )
    
    # Создать сессию
    from app.utils.security import create_access_token
    from datetime import timedelta
    from app.config import settings
    
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=settings.access_token_expire_minutes)
    )
    
    response = RedirectResponse(url="/dashboard", status_code=status.HTTP_302_FOUND)
    response.set_cookie(key="access_token", value=access_token, httponly=True)
    return response


@router.post("/register", response_class=HTMLResponse)
async def auth_register(
    request: Request,
    name: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db)
):
    """Обработка регистрации"""
    from app.schemes.user import UserCreate
    from app.utils.security import create_access_token
    from datetime import timedelta
    from app.config import settings
    
    user_repo = UserRepository(db)
    
    try:
        user_data = UserCreate(name=name, email=email, password=password)
        user = user_repo.create(user_data)
        
        access_token = create_access_token(
            data={"sub": user.id},
            expires_delta=timedelta(minutes=settings.access_token_expire_minutes)
        )
        
        response = RedirectResponse(url="/dashboard", status_code=status.HTTP_302_FOUND)
        response.set_cookie(key="access_token", value=access_token, httponly=True)
        return response
    except ConflictError as e:
        return templates.TemplateResponse(
            "login.html",
            {"request": request, "error": str(e), "name": name, "email": email}
        )


@router.get("/dashboard", response_class=HTMLResponse)
async def dashboard(
    request: Request,
    tab: str = "feed",
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Главная панель"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    post_repo = PostRepository(db)
    follow_repo = FollowRepository(db)
    user_repo = UserRepository(db)
    
    context = {
        "request": request,
        "current_user": current_user,
        "active_tab": tab,
    }
    
    if tab == "feed":
        # Получить посты для ленты
        following_ids = follow_repo.get_following_ids(current_user.id)
        posts = post_repo.get_feed(current_user.id, following_ids)
        
        # Обогатить посты данными
        enriched_posts = []
        for post in posts:
            post_dict = {
                "id": post.id,
                "title": post.title,
                "content": post.content,
                "image": post.image,
                "created_at": post.created_at,
                "author_id": post.author_id,
                "author": {
                    "id": post.author.id,
                    "name": post.author.name,
                    "email": post.author.email,
                    "avatar": post.author.avatar,
                },
                "likes_count": len(post.likes),
                "comments_count": len(post.comments),
                "user_liked": any(like.user_id == current_user.id for like in post.likes),
                "comments": [
                    {
                        "id": c.id,
                        "text": c.text,
                        "author": {"name": c.author.name, "avatar": c.author.avatar}
                    }
                    for c in post.comments
                ]
            }
            enriched_posts.append(post_dict)
        
        # Рекомендуемые авторы
        all_users_list = user_repo.get_all()
        recommended = [
            {
                "id": u.id,
                "name": u.name,
                "avatar": u.avatar,
                "posts_count": len(u.posts)
            }
            for u in all_users_list
            if u.id != current_user.id and u.id not in following_ids
        ][:5]
        
        context.update({
            "posts": enriched_posts,
            "recommended_authors": recommended,
            "all_users": [
                {
                    "id": u.id,
                    "name": u.name,
                    "avatar": u.avatar,
                    "posts_count": len(u.posts)
                }
                for u in all_users_list
            ]
        })
        
        # Добавить following_ids для шаблона
        current_user.following_ids = following_ids
    
    elif tab == "profile":
        # Получить статистику пользователя
        current_user.posts_count = len(current_user.posts)
        current_user.followers_count = len(follow_repo.get_followers_ids(current_user.id))
        current_user.following_count = len(follow_repo.get_following_ids(current_user.id))
        current_user.following_ids = follow_repo.get_following_ids(current_user.id)
        
        # Получить посты пользователя
        user_posts = post_repo.get_by_author(current_user.id)
        current_user.posts = [
            {"id": p.id, "title": p.title, "content": p.content[:100] + "..." if len(p.content) > 100 else p.content}
            for p in user_posts
        ]
    
    elif tab == "friends":
        # Поиск пользователей
        all_users_list = user_repo.get_all()
        if search:
            all_users_list = user_repo.search(search)
        
        following_ids = follow_repo.get_following_ids(current_user.id)
        current_user.following_ids = following_ids
        
        context.update({
            "filtered_users": [
                {
                    "id": u.id,
                    "name": u.name,
                    "email": u.email,
                    "avatar": u.avatar,
                    "bio": u.bio,
                    "posts_count": len(u.posts)
                }
                for u in all_users_list
                if u.id != current_user.id
            ],
            "all_users": [
                {
                    "id": u.id,
                    "name": u.name,
                    "avatar": u.avatar
                }
                for u in user_repo.get_all()
            ],
            "search_query": search
        })
    
    return templates.TemplateResponse("dashboard.html", context)


@router.get("/create-post", response_class=HTMLResponse)
async def create_post_page(
    request: Request,
    error: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Страница создания поста"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    return templates.TemplateResponse(
        "create_post.html",
        {"request": request, "current_user": current_user, "error": error}
    )


@router.post("/create-post", response_class=HTMLResponse)
async def create_post(
    request: Request,
    title: str = Form(...),
    content: str = Form(...),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    """Обработка создания поста"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    from app.schemes.post import PostCreate
    
    image_data = None
    if image:
        image_bytes = await image.read()
        image_base64 = base64.b64encode(image_bytes).decode()
        image_data = f"data:{image.content_type};base64,{image_base64}"
    
    try:
        post_repo = PostRepository(db)
        post_data = PostCreate(title=title, content=content, image=image_data)
        post_repo.create(current_user.id, post_data)
        
        return RedirectResponse(url="/dashboard?tab=feed", status_code=status.HTTP_302_FOUND)
    except Exception as e:
        return templates.TemplateResponse(
            "create_post.html",
            {
                "request": request,
                "current_user": current_user,
                "error": str(e),
                "title": title,
                "content": content
            }
        )


@router.get("/edit-profile", response_class=HTMLResponse)
async def edit_profile_page(
    request: Request,
    error: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Страница редактирования профиля"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    return templates.TemplateResponse(
        "edit_profile.html",
        {"request": request, "current_user": current_user, "error": error}
    )


@router.post("/edit-profile", response_class=HTMLResponse)
async def edit_profile(
    request: Request,
    name: str = Form(...),
    bio: Optional[str] = Form(None),
    avatar: Optional[str] = Form(None),
    db: Session = Depends(get_db)
):
    """Обработка редактирования профиля"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    from app.schemes.user import UserUpdate
    
    try:
        user_repo = UserRepository(db)
        user_data = UserUpdate(name=name, bio=bio, avatar=avatar)
        user_repo.update(current_user.id, user_data)
        
        return RedirectResponse(url="/dashboard?tab=profile", status_code=status.HTTP_302_FOUND)
    except Exception as e:
        return templates.TemplateResponse(
            "edit_profile.html",
            {"request": request, "current_user": current_user, "error": str(e)}
        )


@router.post("/post/{post_id}/like", response_class=HTMLResponse)
async def toggle_like(
    post_id: int,
    request: Request,
    db: Session = Depends(get_db)
):
    """Переключить лайк на посте"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    like_repo = LikeRepository(db)
    like_repo.toggle(current_user.id, post_id)
    
    return RedirectResponse(url="/dashboard?tab=feed", status_code=status.HTTP_302_FOUND)


@router.post("/post/{post_id}/comment", response_class=HTMLResponse)
async def add_comment(
    post_id: int,
    request: Request,
    text: str = Form(...),
    db: Session = Depends(get_db)
):
    """Добавить комментарий к посту"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    from app.schemes.comment import CommentCreate
    
    comment_repo = CommentRepository(db)
    comment_data = CommentCreate(text=text)
    comment_repo.create(current_user.id, post_id, comment_data)
    
    return RedirectResponse(url="/dashboard?tab=feed", status_code=status.HTTP_302_FOUND)


@router.post("/user/{user_id}/follow", response_class=HTMLResponse)
async def toggle_follow(
    user_id: int,
    request: Request,
    db: Session = Depends(get_db)
):
    """Переключить подписку на пользователя"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    follow_repo = FollowRepository(db)
    follow_repo.toggle(current_user.id, user_id)
    
    # Определить откуда пришел запрос
    referer = request.headers.get("referer", "/dashboard")
    return RedirectResponse(url=referer, status_code=status.HTTP_302_FOUND)


@router.post("/post/{post_id}/delete", response_class=HTMLResponse)
async def delete_post(
    post_id: int,
    request: Request,
    db: Session = Depends(get_db)
):
    """Удалить пост"""
    current_user = await get_current_user_optional(request, db)
    if not current_user:
        return RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    
    post_repo = PostRepository(db)
    try:
        post_repo.delete(post_id, current_user.id)
    except (NotFoundError, ForbiddenError):
        pass
    
    return RedirectResponse(url="/dashboard?tab=feed", status_code=status.HTTP_302_FOUND)


@router.get("/logout", response_class=HTMLResponse)
async def logout(request: Request):
    """Выход из системы"""
    response = RedirectResponse(url="/login", status_code=status.HTTP_302_FOUND)
    response.delete_cookie(key="access_token")
    return response

