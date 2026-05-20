"""
活动日志模型
"""

import uuid
from typing import TYPE_CHECKING, Optional

from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.ticket import Ticket
    from app.models.user import User


class ActivityLog(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """活动日志表 - 记录工单的所有操作历史"""

    __tablename__ = "activity_logs"

    ticket_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("tickets.id"), nullable=False, comment="工单ID"
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, comment="操作人ID"
    )
    action: Mapped[str] = mapped_column(String(50), nullable=False, comment="操作类型")
    detail: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="操作详情(JSON)")
    old_value: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="变更前的值")
    new_value: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="变更后的值")

    # 关系
    ticket: Mapped["Ticket"] = relationship("Ticket", back_populates="activity_logs")
    user: Mapped["User"] = relationship("User")
