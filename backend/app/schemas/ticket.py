"""
工单相关 Schema
"""

from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel, Field


class TicketBase(BaseModel):
    """工单基础字段"""
    title: str = Field(..., min_length=1, max_length=500, description="工单标题")
    description: Optional[str] = Field(None, description="工单描述")
    ticket_type: str = Field(..., description="工单类型")
    priority: str = Field(default="P2", description="优先级")
    source: str = Field(default="手动创建", description="来源")
    assignee_id: Optional[UUID] = Field(None, description="处理人ID")
    department_id: Optional[UUID] = Field(None, description="所属部门ID")
    version_id: Optional[UUID] = Field(None, description="关联版本ID")
    deadline: Optional[datetime] = Field(None, description="截止日期")
    is_recurrence: bool = Field(default=False, description="是否为复发问题")
    recurrence_source_id: Optional[UUID] = Field(None, description="复发来源工单ID")
    external_id: Optional[str] = Field(None, description="外部系统ID")


class TicketCreate(TicketBase):
    """创建工单"""
    pass


class TicketUpdate(BaseModel):
    """更新工单"""
    title: Optional[str] = Field(None, min_length=1, max_length=500)
    description: Optional[str] = None
    ticket_type: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    assignee_id: Optional[UUID] = None
    department_id: Optional[UUID] = None
    version_id: Optional[UUID] = None
    deadline: Optional[datetime] = None
    is_recurrence: Optional[bool] = None


class TicketStatusUpdate(BaseModel):
    """工单状态变更"""
    status: str = Field(..., description="目标状态")
    comment: Optional[str] = Field(None, description="变更说明")


class TicketTransfer(BaseModel):
    """工单转单"""
    to_user_id: UUID = Field(..., description="转入人ID")
    to_department_id: Optional[UUID] = Field(None, description="转入部门ID")
    reason: Optional[str] = Field(None, description="转单原因")


class TicketResponse(BaseModel):
    """工单响应"""
    id: UUID
    title: str
    description: Optional[str] = None
    ticket_type: str
    priority: str
    status: str
    source: str
    creator_id: UUID
    assignee_id: Optional[UUID] = None
    department_id: Optional[UUID] = None
    version_id: Optional[UUID] = None
    sla_rule_id: Optional[UUID] = None
    external_id: Optional[str] = None
    is_recurrence: bool
    recurrence_source_id: Optional[UUID] = None
    deadline: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    closed_at: Optional[datetime] = None
    sla_respond_deadline: Optional[datetime] = None
    sla_resolve_deadline: Optional[datetime] = None

    model_config = {"from_attributes": True}


class TicketListQuery(BaseModel):
    """工单列表查询参数"""
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=20, ge=1, le=100)
    status: Optional[str] = None
    priority: Optional[str] = None
    ticket_type: Optional[str] = None
    assignee_id: Optional[UUID] = None
    department_id: Optional[UUID] = None
    keyword: Optional[str] = None
    created_from: Optional[datetime] = None
    created_to: Optional[datetime] = None
