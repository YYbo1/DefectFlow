"""
工单相关路由
"""

from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user, get_db
from app.models.ticket import Ticket
from app.models.transfer_log import TransferLog
from app.models.activity_log import ActivityLog
from app.models.user import User
from app.schemas.common import PaginatedResponse
from app.schemas.ticket import (
    TicketCreate,
    TicketResponse,
    TicketStatusUpdate,
    TicketTransfer,
    TicketUpdate,
)

router = APIRouter(prefix="/tickets", tags=["工单"])


@router.get("", response_model=PaginatedResponse[TicketResponse])
async def list_tickets(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    status_filter: Optional[str] = Query(None, alias="status"),
    priority: Optional[str] = None,
    ticket_type: Optional[str] = None,
    assignee_id: Optional[UUID] = None,
    department_id: Optional[UUID] = None,
    keyword: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """获取工单列表（支持筛选和分页）"""
    query = select(Ticket)

    # 应用筛选条件
    if status_filter:
        query = query.where(Ticket.status == status_filter)
    if priority:
        query = query.where(Ticket.priority == priority)
    if ticket_type:
        query = query.where(Ticket.ticket_type == ticket_type)
    if assignee_id:
        query = query.where(Ticket.assignee_id == assignee_id)
    if department_id:
        query = query.where(Ticket.department_id == department_id)
    if keyword:
        query = query.where(Ticket.title.ilike(f"%{keyword}%"))

    # 获取总数
    count_query = select(func.count()).select_from(query.subquery())
    total = (await db.execute(count_query)).scalar() or 0

    # 分页
    offset = (page - 1) * page_size
    query = query.order_by(Ticket.created_at.desc()).offset(offset).limit(page_size)
    result = await db.execute(query)
    tickets = result.scalars().all()

    total_pages = (total + page_size - 1) // page_size

    return PaginatedResponse(
        items=[TicketResponse.model_validate(t) for t in tickets],
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.post("", response_model=TicketResponse, status_code=status.HTTP_201_CREATED)
async def create_ticket(
    ticket_in: TicketCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """创建工单"""
    ticket = Ticket(
        **ticket_in.model_dump(),
        creator_id=current_user.id,
    )
    db.add(ticket)
    await db.flush()
    await db.refresh(ticket)

    # 记录活动日志
    log = ActivityLog(
        ticket_id=ticket.id,
        user_id=current_user.id,
        action="创建",
        detail="创建工单",
    )
    db.add(log)

    return ticket


@router.get("/{ticket_id}", response_model=TicketResponse)
async def get_ticket(
    ticket_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """获取工单详情"""
    result = await db.execute(select(Ticket).where(Ticket.id == ticket_id))
    ticket = result.scalar_one_or_none()
    if not ticket:
        raise HTTPException(status_code=404, detail="工单不存在")
    return ticket


@router.put("/{ticket_id}", response_model=TicketResponse)
async def update_ticket(
    ticket_id: UUID,
    ticket_in: TicketUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """更新工单"""
    result = await db.execute(select(Ticket).where(Ticket.id == ticket_id))
    ticket = result.scalar_one_or_none()
    if not ticket:
        raise HTTPException(status_code=404, detail="工单不存在")

    update_data = ticket_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(ticket, field, value)

    await db.flush()
    await db.refresh(ticket)
    return ticket


@router.post("/{ticket_id}/status", response_model=TicketResponse)
async def change_ticket_status(
    ticket_id: UUID,
    status_update: TicketStatusUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """变更工单状态"""
    result = await db.execute(select(Ticket).where(Ticket.id == ticket_id))
    ticket = result.scalar_one_or_none()
    if not ticket:
        raise HTTPException(status_code=404, detail="工单不存在")

    old_status = ticket.status
    ticket.status = status_update.status

    # 如果状态为已关闭，记录关闭时间
    if status_update.status in ("已关闭", "待验证"):
        from datetime import datetime, timezone
        ticket.closed_at = datetime.now(timezone.utc)

    # 记录活动日志
    log = ActivityLog(
        ticket_id=ticket.id,
        user_id=current_user.id,
        action="状态变更",
        old_value=old_status,
        new_value=status_update.status,
        detail=status_update.comment,
    )
    db.add(log)

    await db.flush()
    await db.refresh(ticket)
    return ticket


@router.post("/{ticket_id}/transfer", response_model=TicketResponse)
async def transfer_ticket(
    ticket_id: UUID,
    transfer: TicketTransfer,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """转单"""
    result = await db.execute(select(Ticket).where(Ticket.id == ticket_id))
    ticket = result.scalar_one_or_none()
    if not ticket:
        raise HTTPException(status_code=404, detail="工单不存在")

    old_assignee_id = ticket.assignee_id
    ticket.assignee_id = transfer.to_user_id
    if transfer.to_department_id:
        ticket.department_id = transfer.to_department_id

    # 记录转单日志
    transfer_log = TransferLog(
        ticket_id=ticket.id,
        from_user_id=current_user.id,
        to_user_id=transfer.to_user_id,
        from_department_id=ticket.department_id,
        to_department_id=transfer.to_department_id,
        reason=transfer.reason,
    )
    db.add(transfer_log)

    # 记录活动日志
    activity = ActivityLog(
        ticket_id=ticket.id,
        user_id=current_user.id,
        action="转单",
        detail=transfer.reason,
        old_value=str(old_assignee_id) if old_assignee_id else None,
        new_value=str(transfer.to_user_id),
    )
    db.add(activity)

    await db.flush()
    await db.refresh(ticket)
    return ticket


@router.delete("/{ticket_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_ticket(
    ticket_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """删除工单（软删除或物理删除，根据业务需求）"""
    result = await db.execute(select(Ticket).where(Ticket.id == ticket_id))
    ticket = result.scalar_one_or_none()
    if not ticket:
        raise HTTPException(status_code=404, detail="工单不存在")

    await db.delete(ticket)
