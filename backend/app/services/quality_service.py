"""
质量指标计算服务
"""

from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List, Optional
from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.ticket import Ticket


class QualityService:
    """质量指标计算与看板数据服务"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_overview(
        self,
        start_date: Optional[datetime] = None,
        end_date: Optional[datetime] = None,
        department_id: Optional[UUID] = None,
    ) -> Dict[str, Any]:
        """获取质量总览数据"""
        filters = []
        if start_date:
            filters.append(Ticket.created_at >= start_date)
        if end_date:
            filters.append(Ticket.created_at <= end_date)
        if department_id:
            filters.append(Ticket.department_id == department_id)

        # 总工单数
        total_query = select(func.count(Ticket.id)).where(*filters)
        total = (await self.db.execute(total_query)).scalar() or 0

        # 已解决数
        resolved_query = select(func.count(Ticket.id)).where(
            Ticket.status.in_(["待验证", "已关闭"]),
            *filters,
        )
        resolved = (await self.db.execute(resolved_query)).scalar() or 0

        # 复发数
        recurrence_query = select(func.count(Ticket.id)).where(
            Ticket.is_recurrence == True,
            *filters,
        )
        recurrence = (await self.db.execute(recurrence_query)).scalar() or 0

        return {
            "total": total,
            "resolved": resolved,
            "resolution_rate": round(resolved / total * 100, 2) if total > 0 else 0,
            "recurrence_count": recurrence,
            "recurrence_rate": round(recurrence / total * 100, 2) if total > 0 else 0,
        }

    async def get_sla_compliance(
        self,
        start_date: Optional[datetime] = None,
        end_date: Optional[datetime] = None,
    ) -> Dict[str, Any]:
        """计算 SLA 达标率"""
        filters = []
        if start_date:
            filters.append(Ticket.created_at >= start_date)
        if end_date:
            filters.append(Ticket.created_at <= end_date)

        # 有 SLA 规则的工单
        sla_query = select(func.count(Ticket.id)).where(
            Ticket.sla_resolve_deadline.isnot(None),
            *filters,
        )
        total_with_sla = (await self.db.execute(sla_query)).scalar() or 0

        # SLA 超时的工单（已超过截止时间但未解决）
        breached_query = select(func.count(Ticket.id)).where(
            Ticket.sla_resolve_deadline.isnot(None),
            Ticket.status.notin_(["待验证", "已关闭"]),
            Ticket.sla_resolve_deadline < func.now(),
            *filters,
        )
        breached = (await self.db.execute(breached_query)).scalar() or 0

        compliance_rate = (
            round((total_with_sla - breached) / total_with_sla * 100, 2)
            if total_with_sla > 0
            else 100.0
        )

        return {
            "total_with_sla": total_with_sla,
            "breached": breached,
            "compliant": total_with_sla - breached,
            "compliance_rate": compliance_rate,
        }

    async def get_avg_resolve_time(
        self,
        start_date: Optional[datetime] = None,
        end_date: Optional[datetime] = None,
    ) -> Optional[float]:
        """计算平均解决时长（小时）"""
        filters = [
            Ticket.closed_at.isnot(None),
        ]
        if start_date:
            filters.append(Ticket.created_at >= start_date)
        if end_date:
            filters.append(Ticket.created_at <= end_date)

        # TODO: 根据数据库类型使用不同的时间差计算方式
        # PostgreSQL: EXTRACT(EPOCH FROM (closed_at - created_at)) / 3600
        return None

    async def get_department_ranking(self) -> List[Dict[str, Any]]:
        """获取部门工单处理排名"""
        # TODO: 按部门聚合工单统计
        return []

    async def get_type_distribution(
        self,
        start_date: Optional[datetime] = None,
        end_date: Optional[datetime] = None,
    ) -> Dict[str, int]:
        """获取工单类型分布"""
        filters = []
        if start_date:
            filters.append(Ticket.created_at >= start_date)
        if end_date:
            filters.append(Ticket.created_at <= end_date)

        query = (
            select(Ticket.ticket_type, func.count().label("count"))
            .where(*filters)
            .group_by(Ticket.ticket_type)
        )
        result = await self.db.execute(query)
        return {row.ticket_type: row.count for row in result.all()}
