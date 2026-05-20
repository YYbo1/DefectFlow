"""
版本相关 Schema
"""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class VersionBase(BaseModel):
    """版本基础字段"""
    name: str = Field(..., min_length=1, max_length=200, description="版本名称")
    version_type: str = Field(..., description="版本类型：大包/小包")
    description: Optional[str] = Field(None, description="版本描述")
    release_date: Optional[datetime] = Field(None, description="发布日期")
    parent_id: Optional[UUID] = Field(None, description="父版本ID")


class VersionCreate(VersionBase):
    """创建版本"""
    pass


class VersionUpdate(BaseModel):
    """更新版本"""
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    version_type: Optional[str] = None
    description: Optional[str] = None
    release_date: Optional[datetime] = None
    parent_id: Optional[UUID] = None


class VersionResponse(BaseModel):
    """版本响应"""
    id: UUID
    name: str
    version_type: str
    description: Optional[str] = None
    release_date: Optional[datetime] = None
    parent_id: Optional[UUID] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
