"""
Bag 文件模型
"""

import uuid
from typing import TYPE_CHECKING, Optional

from sqlalchemy import BigInteger, DateTime, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.ticket import Ticket


class BagFile(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """Bag 文件记录表"""

    __tablename__ = "bag_files"

    ticket_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("tickets.id"), nullable=False, comment="关联工单ID"
    )
    file_name: Mapped[str] = mapped_column(String(500), nullable=False, comment="文件名")
    file_path: Mapped[str] = mapped_column(String(1000), nullable=False, comment="COS 存储路径")
    file_size: Mapped[Optional[int]] = mapped_column(BigInteger, nullable=True, comment="文件大小(字节)")
    cos_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="COS 访问URL")
    upload_status: Mapped[str] = mapped_column(
        String(20), default="uploaded", nullable=False, comment="上传状态"
    )
    description: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, comment="文件描述")

    # 关系
    ticket: Mapped["Ticket"] = relationship("Ticket", back_populates="bag_files")
