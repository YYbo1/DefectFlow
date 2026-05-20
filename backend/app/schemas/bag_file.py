"""
Bag 文件相关 Schema
"""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class BagFileBase(BaseModel):
    """Bag文件基础字段"""
    file_name: str = Field(..., max_length=500, description="文件名")
    file_path: str = Field(..., max_length=1000, description="存储路径")
    file_size: Optional[int] = Field(None, description="文件大小(字节)")
    description: Optional[str] = Field(None, max_length=500, description="文件描述")


class BagFileCreate(BagFileBase):
    """创建Bag文件记录"""
    ticket_id: UUID = Field(..., description="关联工单ID")


class BagFileResponse(BaseModel):
    """Bag文件响应"""
    id: UUID
    ticket_id: UUID
    file_name: str
    file_path: str
    file_size: Optional[int] = None
    cos_url: Optional[str] = None
    upload_status: str
    description: Optional[str] = None
    created_at: datetime

    model_config = {"from_attributes": True}
