"""
SLA 规则相关 Schema
"""

from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class SlaRuleBase(BaseModel):
    name: str
    tag: str
    p0_respond_minutes: int = 120
    p0_resolve_minutes: int = 480
    p1_respond_minutes: int = 480
    p1_resolve_minutes: int = 2880
    p2_respond_minutes: int = 1440
    p2_resolve_minutes: int = 4320
    p3_respond_minutes: int = 4320
    p3_resolve_minutes: int = 10080
    is_default: bool = False
    is_active: bool = True
    description: Optional[str] = None


class SlaRuleCreate(SlaRuleBase):
    pass


class SlaRuleUpdate(BaseModel):
    name: Optional[str] = None
    tag: Optional[str] = None
    p0_respond_minutes: Optional[int] = None
    p0_resolve_minutes: Optional[int] = None
    p1_respond_minutes: Optional[int] = None
    p1_resolve_minutes: Optional[int] = None
    p2_respond_minutes: Optional[int] = None
    p2_resolve_minutes: Optional[int] = None
    p3_respond_minutes: Optional[int] = None
    p3_resolve_minutes: Optional[int] = None
    is_default: Optional[bool] = None
    is_active: Optional[bool] = None
    description: Optional[str] = None


class SlaRuleResponse(SlaRuleBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
