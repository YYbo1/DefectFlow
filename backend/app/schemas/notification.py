"""
通知相关 Schema
"""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class NotificationResponse(BaseModel):
    """通知响应"""
    id: UUID
    user_id: UUID
    title: str
    content: Optional[str] = None
    notification_type: str
    related_ticket_id: Optional[UUID] = None
    is_read: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class NotificationMarkRead(BaseModel):
    """标记通知已读"""
    notification_ids: list[UUID] = Field(..., description="要标记为已读的通知ID列表")
