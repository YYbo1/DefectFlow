"""
工单业务逻辑服务
"""

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.ticket import Ticket
from app.models.activity_log import ActivityLog
from app.models.transfer_log import TransferLog


class TicketService:
    """工单核心业务服务"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create_ticket(
        self,
        creator_id: UUID,
        title: str,
        ticket_type: str,
        description: Optional[str] = None,
        priority: str = "P2",
        assignee_id: Optional[UUID] = None,
        department_id: Optional[UUID] = None,
        version_id: Optional[UUID] = None,
        **kwargs,
    ) -> Ticket:
        """创建工单并自动匹配 SLA 规则"""
        ticket = Ticket(
            title=title,
            description=description,
            ticket_type=ticket_type,
            priority=priority,
            creator_id=creator_id,
            assignee_id=assignee_id,
            department_id=department_id,
            version_id=version_id,
            **kwargs,
        )
        self.db.add(ticket)
        await self.db.flush()

        # 自动匹配 SLA 规则
        await self._apply_sla_rule(ticket)

        # 记录活动日志
        log = ActivityLog(
            ticket_id=ticket.id,
            user_id=creator_id,
            action="创建",
            detail="创建工单",
        )
        self.db.add(log)

        await self.db.refresh(ticket)
        return ticket

    async def change_status(
        self,
        ticket_id: UUID,
        new_status: str,
        operator_id: UUID,
        comment: Optional[str] = None,
    ) -> Ticket:
        """工单状态流转"""
        result = await self.db.execute(
            select(Ticket).where(Ticket.id == ticket_id)
        )
        ticket = result.scalar_one_or_none()
        if not ticket:
            raise ValueError("工单不存在")

        # TODO: 校验状态流转是否合法
        old_status = ticket.status
        ticket.status = new_status

        if new_status in ("已关闭", "待验证"):
            ticket.closed_at = datetime.now(timezone.utc)

        # 活动日志
        log = ActivityLog(
            ticket_id=ticket.id,
            user_id=operator_id,
            action="状态变更",
            old_value=old_status,
            new_value=new_status,
            detail=comment,
        )
        self.db.add(log)

        await self.db.flush()
        await self.db.refresh(ticket)
        return ticket

    async def transfer_ticket(
        self,
        ticket_id: UUID,
        from_user_id: UUID,
        to_user_id: UUID,
        to_department_id: Optional[UUID] = None,
        reason: Optional[str] = None,
    ) -> Ticket:
        """转单"""
        result = await self.db.execute(
            select(Ticket).where(Ticket.id == ticket_id)
        )
        ticket = result.scalar_one_or_none()
        if not ticket:
            raise ValueError("工单不存在")

        old_assignee = ticket.assignee_id
        ticket.assignee_id = to_user_id
        if to_department_id:
            ticket.department_id = to_department_id

        # 转单日志
        transfer_log = TransferLog(
            ticket_id=ticket.id,
            from_user_id=from_user_id,
            to_user_id=to_user_id,
            from_department_id=ticket.department_id,
            to_department_id=to_department_id,
            reason=reason,
        )
        self.db.add(transfer_log)

        await self.db.flush()
        await self.db.refresh(ticket)
        return ticket

    async def _apply_sla_rule(self, ticket: Ticket) -> None:
        """自动匹配默认 SLA 规则并根据优先级计算截止时间"""
        from app.models.sla_rule import SlaRule

        # 查找默认启用的 SLA 规则
        result = await self.db.execute(
            select(SlaRule).where(
                SlaRule.is_active == True,
                SlaRule.is_default == True,
            )
        )
        rule = result.scalar_one_or_none()
        if rule:
            ticket.sla_rule_id = rule.id
            now = datetime.now(timezone.utc)
            from datetime import timedelta

            # 根据工单优先级获取对应的时限字段
            priority_key = ticket.priority.lower()
            respond_minutes = getattr(rule, f"{priority_key}_respond_minutes", rule.p2_respond_minutes)
            resolve_minutes = getattr(rule, f"{priority_key}_resolve_minutes", rule.p2_resolve_minutes)

            ticket.sla_respond_deadline = now + timedelta(minutes=respond_minutes)
            ticket.sla_resolve_deadline = now + timedelta(minutes=resolve_minutes)

    async def check_similarity(self, ticket_id: UUID) -> list[dict]:
        """检查工单相似度（调用 AI 服务）"""
        # TODO: 调用 similarity_service
        return []
