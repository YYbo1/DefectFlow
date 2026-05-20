"""
质量看板路由
"""

from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user, get_db
from app.models.ticket import Ticket
from app.models.user import User

router = APIRouter(prefix="/quality", tags=["质量看板"])


@router.get("/overview")
async def get_quality_overview(
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    department_id: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    获取质量看板总览数据
    包含：工单总数、各状态分布、SLA达标率、平均处理时长等
    """
    # 基础查询
    query = select(Ticket)
    if start_date:
        query = query.where(Ticket.created_at >= start_date)
    if end_date:
        query = query.where(Ticket.created_at <= end_date)

    # 工单总数
    total_query = select(func.count()).select_from(query.subquery())
    total = (await db.execute(total_query)).scalar() or 0

    # 各状态数量
    status_query = (
        select(Ticket.status, func.count().label("count"))
        .group_by(Ticket.status)
    )
    if start_date:
        status_query = status_query.where(Ticket.created_at >= start_date)
    if end_date:
        status_query = status_query.where(Ticket.created_at <= end_date)

    status_result = await db.execute(status_query)
    status_distribution = {row.status: row.count for row in status_result.all()}

    # 各优先级数量
    priority_query = (
        select(Ticket.priority, func.count().label("count"))
        .group_by(Ticket.priority)
    )
    if start_date:
        priority_query = priority_query.where(Ticket.created_at >= start_date)
    if end_date:
        priority_query = priority_query.where(Ticket.created_at <= end_date)

    priority_result = await db.execute(priority_query)
    priority_distribution = {row.priority: row.count for row in priority_result.all()}

    # TODO: SLA 达标率计算 - 需要 SLA service 配合
    # TODO: 平均处理时长计算
    # TODO: 复发率计算

    return {
        "total_tickets": total,
        "status_distribution": status_distribution,
        "priority_distribution": priority_distribution,
        "sla_compliance_rate": None,  # TODO
        "avg_resolve_hours": None,  # TODO
        "recurrence_rate": None,  # TODO
    }


@router.get("/trends")
async def get_quality_trends(
    days: int = Query(default=30, ge=7, le=365),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    获取质量趋势数据（按日统计）
    """
    # TODO: 按日聚合工单创建数、关闭数、SLA超期数
    return {
        "period_days": days,
        "daily_created": [],  # TODO: 每日创建数
        "daily_closed": [],  # TODO: 每日关闭数
        "daily_sla_breach": [],  # TODO: 每日SLA超期数
    }


@router.get("/department-stats")
async def get_department_stats(
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    按部门统计工单指标
    """
    # TODO: 按部门聚合统计
    return {
        "departments": [],  # TODO: 各部门统计数据
    }
