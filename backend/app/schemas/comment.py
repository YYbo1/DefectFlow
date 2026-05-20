"""
评论相关 Schema
"""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class CommentCreate(BaseModel):
    """创建评论"""
    content: str = Field(..., min_length=1, description="评论内容")
    parent_id: Optional[UUID] = Field(None, description="父评论ID（用于回复）")


class CommentResponse(BaseModel):
    """评论响应"""
    id: UUID
    ticket_id: UUID
    author_id: UUID
    content: str
    parent_id: Optional[UUID] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
