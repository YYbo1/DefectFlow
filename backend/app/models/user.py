"""
用户模型
"""

import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import Boolean, String, ForeignKey, Enum as SAEnum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.department import Department
    from app.models.ticket import Ticket
    from app.models.comment import Comment
    from app.models.notification import Notification

import enum


class UserRole(str, enum.Enum):
    """用户角色枚举"""
    MEMBER = "普通成员"
    DEPT_LEADER = "部门负责人"
    QUALITY_ANALYST = "质量分析员"
    ADMIN = "管理员"


class UserType(str, enum.Enum):
    """用户类型枚举"""
    INTERNAL = "内部"
    EXTERNAL = "外部客户"


class User(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """用户表"""

    __tablename__ = "users"

    name: Mapped[str] = mapped_column(String(100), nullable=False, comment="用户姓名")
    email: Mapped[Optional[str]] = mapped_column(String(200), unique=True, nullable=True, comment="邮箱")
    phone: Mapped[Optional[str]] = mapped_column(String(20), nullable=True, comment="手机号")
    dingtalk_id: Mapped[Optional[str]] = mapped_column(String(100), nullable=True, comment="钉钉用户ID")
    role: Mapped[str] = mapped_column(
        String(20), default=UserRole.MEMBER.value, nullable=False, comment="角色"
    )
    user_type: Mapped[str] = mapped_column(
        String(20), default=UserType.INTERNAL.value, nullable=False, comment="用户类型"
    )
    department_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("departments.id"),
        nullable=True,
        comment="所属部门ID",
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, comment="是否启用")
    hashed_password: Mapped[Optional[str]] = mapped_column(String(255), nullable=True, comment="密码哈希")

    # 关系
    department: Mapped[Optional["Department"]] = relationship("Department", back_populates="users")
    created_tickets: Mapped[List["Ticket"]] = relationship(
        "Ticket", foreign_keys="Ticket.creator_id", back_populates="creator"
    )
    assigned_tickets: Mapped[List["Ticket"]] = relationship(
        "Ticket", foreign_keys="Ticket.assignee_id", back_populates="assignee"
    )
    comments: Mapped[List["Comment"]] = relationship("Comment", back_populates="author")
    notifications: Mapped[List["Notification"]] = relationship("Notification", back_populates="user")
