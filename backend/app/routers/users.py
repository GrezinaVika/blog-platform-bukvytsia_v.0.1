from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.dependencies import get_current_user
from app.repositories import UserRepository, FollowRepository
from app.schemes.user import UserUpdate, UserResponse
from app.models.user import User
from app.exceptions import NotFoundError, ConflictError, ValidationError

router = APIRouter(prefix="/api/users", tags=["users"])


@router.get("", response_model=List[UserResponse])
def get_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    search: str = Query(None),
    db: Session = Depends(get_db)
):
    """Get all users with optional search"""
    user_repo = UserRepository(db)
    if search:
        users = user_repo.search(search, skip=skip, limit=limit)
    else:
        users = user_repo.get_all(skip=skip, limit=limit)
    return users


@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):
    """Get user by ID"""
    user_repo = UserRepository(db)
    try:
        user = user_repo.get_by_id(user_id)
        return user
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))


@router.put("/me", response_model=UserResponse)
def update_current_user(
    user_data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update current user profile"""
    user_repo = UserRepository(db)
    try:
        updated_user = user_repo.update(current_user.id, user_data)
        return updated_user
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))


@router.get("/me/following", response_model=List[UserResponse])
def get_following(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get users that current user is following"""
    follow_repo = FollowRepository(db)
    user_repo = UserRepository(db)
    
    following_ids = follow_repo.get_following_ids(current_user.id)
    users = [user_repo.get_by_id(user_id) for user_id in following_ids]
    return users


@router.get("/me/followers", response_model=List[UserResponse])
def get_followers(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get users that follow current user"""
    follow_repo = FollowRepository(db)
    user_repo = UserRepository(db)
    
    followers_ids = follow_repo.get_followers_ids(current_user.id)
    users = [user_repo.get_by_id(user_id) for user_id in followers_ids]
    return users


@router.post("/{user_id}/follow", status_code=status.HTTP_201_CREATED)
def follow_user(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Follow a user"""
    if user_id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot follow yourself"
        )
    
    follow_repo = FollowRepository(db)
    try:
        follow = follow_repo.create(current_user.id, user_id)
        return {"message": "Successfully followed user", "follow_id": follow.id}
    except (ConflictError, ValidationError) as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))


@router.delete("/{user_id}/follow", status_code=status.HTTP_200_OK)
def unfollow_user(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Unfollow a user"""
    follow_repo = FollowRepository(db)
    try:
        follow_repo.delete(current_user.id, user_id)
        return {"message": "Successfully unfollowed user"}
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))


@router.post("/{user_id}/toggle-follow", status_code=status.HTTP_200_OK)
def toggle_follow(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Toggle follow/unfollow a user"""
    follow_repo = FollowRepository(db)
    try:
        follow, created = follow_repo.toggle(current_user.id, user_id)
        if created:
            return {"message": "Successfully followed user", "following": True}
        else:
            return {"message": "Successfully unfollowed user", "following": False}
    except (ValidationError, NotFoundError) as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

