from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.dependencies import get_current_user
from app.repositories import CommentRepository, PostRepository
from app.schemes.comment import CommentCreate, CommentResponse
from app.models.user import User
from app.exceptions import NotFoundError, ForbiddenError

router = APIRouter(prefix="/api/comments", tags=["comments"])


@router.get("/post/{post_id}", response_model=List[CommentResponse])
def get_post_comments(
    post_id: int,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get comments for a post"""
    comment_repo = CommentRepository(db)
    # Verify post exists
    post_repo = PostRepository(db)
    try:
        post_repo.get_by_id(post_id)
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    
    comments = comment_repo.get_by_post(post_id, skip=skip, limit=limit)
    return comments


@router.post("/post/{post_id}", response_model=CommentResponse, status_code=status.HTTP_201_CREATED)
def create_comment(
    post_id: int,
    comment_data: CommentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a comment on a post"""
    comment_repo = CommentRepository(db)
    post_repo = PostRepository(db)
    
    # Verify post exists
    try:
        post_repo.get_by_id(post_id)
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    
    comment = comment_repo.create(current_user.id, post_id, comment_data)
    return comment


@router.delete("/{comment_id}", status_code=status.HTTP_200_OK)
def delete_comment(
    comment_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a comment"""
    comment_repo = CommentRepository(db)
    try:
        comment_repo.delete(comment_id, current_user.id)
        return {"message": "Comment deleted successfully"}
    except NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))

