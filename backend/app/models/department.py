"""
部门模型
"""

import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import String, Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.user import User


class Department(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """部门表"""

    __tablename__ = "departments"

    name: Mapped[str] = mapped_column(String(100), nullable=False, comment="部门名称")
    description: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, comment="部门描述")
    parent_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("departments.id"),
        nullable=True,
        comment="上级部门ID",
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, comment="是否启用")

    # 关系
    parent: Mapped[Optional["Department"]] = relationship(
        "Department", remote_side="Department.id", back_populates="children"
    )
    children: Mapped[List["Department"]] = relationship(
        "Department", back_populates="parent"
    )
    users: Mapped[List["User"]] = relationship("User", back_populates="department")
