"""
SLA 规则模型
"""

from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import String, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin

if TYPE_CHECKING:
    from app.models.ticket import Ticket


class SlaRule(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    """SLA 规则表"""

    __tablename__ = "sla_rules"

    name: Mapped[str] = mapped_column(String(100), nullable=False, comment="SLA名称")
    tag: Mapped[str] = mapped_column(String(50), unique=True, nullable=False, comment="SLA标签标识")

    # P0 时限（分钟）
    p0_respond_minutes: Mapped[int] = mapped_column(default=120, comment="P0响应时限")
    p0_resolve_minutes: Mapped[int] = mapped_column(default=480, comment="P0解决时限")
    # P1 时限
    p1_respond_minutes: Mapped[int] = mapped_column(default=480, comment="P1响应时限")
    p1_resolve_minutes: Mapped[int] = mapped_column(default=2880, comment="P1解决时限")
    # P2 时限
    p2_respond_minutes: Mapped[int] = mapped_column(default=1440, comment="P2响应时限")
    p2_resolve_minutes: Mapped[int] = mapped_column(default=4320, comment="P2解决时限")
    # P3 时限
    p3_respond_minutes: Mapped[int] = mapped_column(default=4320, comment="P3响应时限")
    p3_resolve_minutes: Mapped[int] = mapped_column(default=10080, comment="P3解决时限")

    is_default: Mapped[bool] = mapped_column(Boolean, default=False, comment="是否为系统默认SLA")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, comment="是否启用")
    description: Mapped[Optional[str]] = mapped_column(String(500), nullable=True, comment="SLA描述")

    # 关系
    tickets: Mapped[List["Ticket"]] = relationship("Ticket", back_populates="sla_rule")
