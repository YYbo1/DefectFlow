"""
SLA 服务 - 计算和超时检查
"""

from datetime import datetime, timedelta, timezone
from typing import List, Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.sla_rule import SlaRule
from app.models.ticket import Ticket


class SlaService:
    """SLA 计算与监控服务"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_applicable_rule(
        self, sla_rule_id: Optional[UUID] = None
    ) -> Optional[SlaRule]:
        """获取适用的 SLA 规则：优先按指定 ID 查找，否则返回默认规则"""
        if sla_rule_id:
            result = await self.db.execute(
                select(SlaRule).where(SlaRule.id == sla_rule_id, SlaRule.is_active == True)
            )
            rule = result.scalar_one_or_none()
            if rule:
                return rule

        # 返回默认规则
        result = await self.db.execute(
            select(SlaRule).where(SlaRule.is_active == True, SlaRule.is_default == True)
        )
        return result.scalar_one_or_none()

    async def calculate_deadlines(
        self, rule: SlaRule, priority: str, created_at: datetime
    ) -> dict:
        """根据 SLA 规则和优先级计算响应和解决截止时间"""
        priority_key = priority.upper()
        respond_minutes = getattr(rule, f"{priority_key.lower()}_respond_minutes", None)
        resolve_minutes = getattr(rule, f"{priority_key.lower()}_resolve_minutes", None)

        if respond_minutes is None or resolve_minutes is None:
            # 默认使用 P2 时限
            respond_minutes = rule.p2_respond_minutes
            resolve_minutes = rule.p2_resolve_minutes

        return {
            "respond_deadline": created_at + timedelta(minutes=respond_minutes),
            "resolve_deadline": created_at + timedelta(minutes=resolve_minutes),
        }

    async def check_sla_breaches(self) -> List[Ticket]:
        """
        检查所有 SLA 即将超时或已超时的工单
        返回需要通知的工单列表
        """
        now = datetime.now(timezone.utc)

        # 查找已超过响应时限但尚未处理的工单
        respond_breached = await self.db.execute(
            select(Ticket).where(
                Ticket.status == "待接收",
                Ticket.sla_respond_deadline.isnot(None),
                Ticket.sla_respond_deadline < now,
            )
        )

        # 查找已超过解决时限但尚未关闭的工单
        resolve_breached = await self.db.execute(
            select(Ticket).where(
                Ticket.status.notin_(["已关闭", "待验证"]),
                Ticket.sla_resolve_deadline.isnot(None),
                Ticket.sla_resolve_deadline < now,
            )
        )

        breached_tickets = list(respond_breached.scalars().all())
        breached_tickets.extend(resolve_breached.scalars().all())
        return breached_tickets

    async def check_sla_warnings(self, warning_hours: int = 2) -> List[Ticket]:
        """
        检查即将超时的工单（提前预警）
        """
        now = datetime.now(timezone.utc)
        warning_time = now + timedelta(hours=warning_hours)

        result = await self.db.execute(
            select(Ticket).where(
                Ticket.status.notin_(["已关闭", "待验证"]),
                Ticket.sla_resolve_deadline.isnot(None),
                Ticket.sla_resolve_deadline <= warning_time,
                Ticket.sla_resolve_deadline > now,
            )
        )
        return list(result.scalars().all())

    async def get_sla_statistics(self) -> dict:
        """获取 SLA 统计数据"""
        # TODO: 统计 SLA 达标率等指标
        return {
            "total_with_sla": 0,
            "breached_count": 0,
            "compliance_rate": 0.0,
        }
