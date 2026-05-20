"""
附件模型
"""

import uuid
from typing import TYPE_CHECKING, Optional

from sqlalchemy import BigInteger, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.ticket import Ticket
    from app.models.user import User


class Attachment(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """工单附件表"""

    __tablename__ = "attachments"

    ticket_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("tickets.id"), nullable=False, comment="工单ID"
    )
    uploader_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, comment="上传人ID"
    )
    file_name: Mapped[str] = mapped_column(String(500), nullable=False, comment="文件名")
    file_path: Mapped[str] = mapped_column(String(1000), nullable=False, comment="存储路径")
    file_size: Mapped[Optional[int]] = mapped_column(BigInteger, nullable=True, comment="文件大小(字节)")
    content_type: Mapped[Optional[str]] = mapped_column(String(100), nullable=True, comment="MIME类型")
    cos_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="COS 访问URL")

    # 关系
    ticket: Mapped["Ticket"] = relationship("Ticket", back_populates="attachments")
    uploader: Mapped["User"] = relationship("User")
