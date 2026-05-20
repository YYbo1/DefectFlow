"""
工单关联模型
"""

import uuid
from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.ticket import Ticket

import enum


class RelationType(str, enum.Enum):
    """关联类型"""
    DUPLICATE = "重复"
    RELATED = "关联"
    BLOCKED_BY = "被阻塞"
    BLOCKS = "阻塞"
    PARENT = "父工单"
    CHILD = "子工单"


class TicketRelation(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """工单关联表"""

    __tablename__ = "ticket_relations"

    source_ticket_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("tickets.id"), nullable=False, comment="源工单ID"
    )
    target_ticket_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("tickets.id"), nullable=False, comment="目标工单ID"
    )
    relation_type: Mapped[str] = mapped_column(
        String(20), nullable=False, comment="关联类型"
    )

    # 关系
    source_ticket: Mapped["Ticket"] = relationship(
        "Ticket", foreign_keys=[source_ticket_id], back_populates="related_from"
    )
    target_ticket: Mapped["Ticket"] = relationship(
        "Ticket", foreign_keys=[target_ticket_id], back_populates="related_to"
    )
