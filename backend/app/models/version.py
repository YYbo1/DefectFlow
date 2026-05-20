"""
版本模型（大包/小包）
"""

import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import String, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.ticket import Ticket

import enum


class VersionType(str, enum.Enum):
    """版本类型"""
    MAJOR = "大包"
    MINOR = "小包"


class Version(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """版本表"""

    __tablename__ = "versions"

    name: Mapped[str] = mapped_column(String(200), nullable=False, comment="版本名称")
    version_type: Mapped[str] = mapped_column(
        String(20), nullable=False, comment="版本类型：大包/小包"
    )
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="版本描述")
    release_date: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True, comment="发布日期"
    )
    parent_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("versions.id"),
        nullable=True,
        comment="父版本ID（小包对应的大包）",
    )

    # 关系
    parent: Mapped[Optional["Version"]] = relationship(
        "Version", remote_side="Version.id", back_populates="children"
    )
    children: Mapped[List["Version"]] = relationship("Version", back_populates="parent")
    tickets: Mapped[List["Ticket"]] = relationship("Ticket", back_populates="version")
