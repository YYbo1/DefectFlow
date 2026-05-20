"""
工单模型
"""

import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import Boolean, DateTime, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.version import Version
    from app.models.sla_rule import SlaRule
    from app.models.bag_file import BagFile
    from app.models.transfer_log import TransferLog
    from app.models.activity_log import ActivityLog
    from app.models.comment import Comment
    from app.models.attachment import Attachment
    from app.models.ticket_relation import TicketRelation

import enum


class TicketType(str, enum.Enum):
    """工单类型"""
    DEFECT = "缺陷"
    REQUIREMENT = "需求"
    CONSULTATION = "咨询"
    OTHER = "其他"


class TicketPriority(str, enum.Enum):
    """优先级"""
    P0 = "P0"
    P1 = "P1"
    P2 = "P2"
    P3 = "P3"


class TicketStatus(str, enum.Enum):
    """工单状态"""
    PENDING_ACCEPT = "待接收"
    IN_PROGRESS = "处理中"
    TRANSFERRED = "已转单"
    SUSPENDED = "搁置中"
    PENDING_VERIFY = "待验证"
    CLOSED = "已关闭"


class TicketSource(str, enum.Enum):
    """工单来源"""
    MANUAL = "手动创建"
    SUPERVISION = "监管云同步"
    API = "API"


class Ticket(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """工单表"""

    __tablename__ = "tickets"

    title: Mapped[str] = mapped_column(String(500), nullable=False, comment="工单标题")
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True, comment="工单描述")
    ticket_type: Mapped[str] = mapped_column(
        String(50), nullable=False, comment="工单类型"
    )
    priority: Mapped[str] = mapped_column(
        String(20), default=TicketPriority.P2.value, nullable=False, comment="优先级"
    )
    status: Mapped[str] = mapped_column(
        String(20), default=TicketStatus.PENDING_ACCEPT.value, nullable=False, comment="状态"
    )
    source: Mapped[str] = mapped_column(
        String(20), default=TicketSource.MANUAL.value, nullable=False, comment="来源"
    )

    # 关联人
    creator_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, comment="创建人ID"
    )
    assignee_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id"), nullable=True, comment="处理人ID"
    )
    department_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("departments.id"), nullable=True, comment="所属部门ID"
    )

    # 版本关联
    version_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("versions.id"), nullable=True, comment="关联版本ID"
    )

    # SLA 关联
    sla_rule_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("sla_rules.id"), nullable=True, comment="适用SLA规则ID"
    )

    # 外部系统标识
    external_id: Mapped[Optional[str]] = mapped_column(
        String(200), nullable=True, comment="外部系统ID（如监管云工单号）"
    )

    # 复发标记
    is_recurrence: Mapped[bool] = mapped_column(
        Boolean, default=False, comment="是否为复发问题"
    )
    recurrence_source_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), ForeignKey("tickets.id"), nullable=True, comment="复发来源工单ID"
    )

    # 时间相关
    deadline: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True, comment="截止日期"
    )
    closed_at: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True, comment="关闭时间"
    )
    sla_respond_deadline: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True, comment="SLA响应截止时间"
    )
    sla_resolve_deadline: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True, comment="SLA解决截止时间"
    )

    # 关系
    creator: Mapped["User"] = relationship(
        "User", foreign_keys=[creator_id], back_populates="created_tickets"
    )
    assignee: Mapped[Optional["User"]] = relationship(
        "User", foreign_keys=[assignee_id], back_populates="assigned_tickets"
    )
    version: Mapped[Optional["Version"]] = relationship("Version", back_populates="tickets")
    sla_rule: Mapped[Optional["SlaRule"]] = relationship("SlaRule", back_populates="tickets")
    recurrence_source: Mapped[Optional["Ticket"]] = relationship(
        "Ticket", remote_side="Ticket.id", foreign_keys=[recurrence_source_id]
    )

    # 一对多关系
    bag_files: Mapped[List["BagFile"]] = relationship("BagFile", back_populates="ticket")
    transfer_logs: Mapped[List["TransferLog"]] = relationship("TransferLog", back_populates="ticket")
    activity_logs: Mapped[List["ActivityLog"]] = relationship("ActivityLog", back_populates="ticket")
    comments: Mapped[List["Comment"]] = relationship("Comment", back_populates="ticket")
    attachments: Mapped[List["Attachment"]] = relationship("Attachment", back_populates="ticket")

    # 工单关联（作为源工单）
    related_from: Mapped[List["TicketRelation"]] = relationship(
        "TicketRelation", foreign_keys="TicketRelation.source_ticket_id", back_populates="source_ticket"
    )
    # 工单关联（作为目标工单）
    related_to: Mapped[List["TicketRelation"]] = relationship(
        "TicketRelation", foreign_keys="TicketRelation.target_ticket_id", back_populates="target_ticket"
    )
