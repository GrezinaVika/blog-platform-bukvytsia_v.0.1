from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.dependencies import get_current_user
from app.repositories import PostRepository, FollowRepository, LikeRepository
from app.schemes.post import PostCreate, PostUpdate, PostResponse
from app.models.user import User
from app.models.post import Post
from app.exceptions import NotFoundError, ForbiddenError, ConflictError

router = APIRouter(prefix="/api/posts", tags=["posts"])


@router.get("", response_model=List[PostResponse])
def get_posts(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get all posts"""
    post_repo = PostRepository(db)
    posts = post_repo.get_all(skip=skip, limit=limit)
    return posts


@router.get("/feed", response_model=List[PostResponse])
def get_feed(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get feed posts (current user + following)"""
    post_repo = PostRepository(db)
    follow_repo = FollowRepository(db)
    
    following_ids = follow_repo.get_following_ids(current_user.id)
    posts = post_repo.get_feed(current_user.id, following_ids, skip=skip, limit=limit)
    return posts


@router.get("/{post_id}", response_model=PostResponse)
def get_post(post_id: int, db: Session = Depends(get_db)):
    """Get post by ID"""
    post_repo = PostRepository(db)
    try:
        post = post_repo.get_by_id(post_id)
        return post
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))


@router.get("/user/{user_id}", response_model=List[PostResponse])
def get_user_posts(
    user_id: int,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get posts by user ID"""
    post_repo = PostRepository(db)
    posts = post_repo.get_by_author(user_id, skip=skip, limit=limit)
    return posts


@router.post("", response_model=PostResponse, status_code=status.HTTP_201_CREATED)
def create_post(
    post_data: PostCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new post"""
    post_repo = PostRepository(db)
    post = post_repo.create(current_user.id, post_data)
    return post


@router.put("/{post_id}", response_model=PostResponse)
def update_post(
    post_id: int,
    post_data: PostUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a post"""
    post_repo = PostRepository(db)
    try:
        updated_post = post_repo.update(post_id, current_user.id, post_data)
        return updated_post
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))


@router.delete("/{post_id}", status_code=status.HTTP_200_OK)
def delete_post(
    post_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a post"""
    post_repo = PostRepository(db)
    try:
        post_repo.delete(post_id, current_user.id)
        return {"message": "Post deleted successfully"}
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))


@router.post("/{post_id}/like", status_code=status.HTTP_200_OK)
def toggle_like(
    post_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Toggle like on a post"""
    like_repo = LikeRepository(db)
    post_repo = PostRepository(db)
    
    # Check if post exists
    try:
        post_repo.get_by_id(post_id)
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    
    try:
        like, created = like_repo.toggle(current_user.id, post_id)
        if created:
            return {"message": "Post liked", "liked": True}
        else:
            return {"message": "Post unliked", "liked": False}
    except ConflictError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))

