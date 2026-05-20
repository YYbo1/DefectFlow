"""
用户相关 Schema
"""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class UserBase(BaseModel):
    """用户基础字段"""
    name: str = Field(..., min_length=1, max_length=100, description="用户姓名")
    email: Optional[str] = Field(None, max_length=200, description="邮箱")
    phone: Optional[str] = Field(None, max_length=20, description="手机号")
    dingtalk_id: Optional[str] = Field(None, max_length=100, description="钉钉用户ID")
    role: str = Field(default="普通成员", description="角色")
    user_type: str = Field(default="内部", description="用户类型")
    department_id: Optional[UUID] = Field(None, description="所属部门ID")


class UserCreate(UserBase):
    """创建用户"""
    password: str = Field(..., min_length=6, max_length=128, description="密码")


class UserUpdate(BaseModel):
    """更新用户"""
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    email: Optional[str] = Field(None, max_length=200)
    phone: Optional[str] = Field(None, max_length=20)
    dingtalk_id: Optional[str] = None
    role: Optional[str] = None
    user_type: Optional[str] = None
    department_id: Optional[UUID] = None
    is_active: Optional[bool] = None


class UserResponse(BaseModel):
    """用户响应"""
    id: UUID
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    dingtalk_id: Optional[str] = None
    role: str
    user_type: str
    department_id: Optional[UUID] = None
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class UserLogin(BaseModel):
    """登录请求"""
    email: str = Field(..., description="邮箱")
    password: str = Field(..., description="密码")


class Token(BaseModel):
    """Token 响应"""
    access_token: str
    token_type: str = "bearer"
    expires_in: int = Field(description="过期时间(秒)")
    user: UserResponse
