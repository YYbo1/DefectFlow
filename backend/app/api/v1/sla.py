"""
SLA 规则管理路由
"""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_active_admin, get_current_user, get_db
from app.models.sla_rule import SlaRule
from app.models.user import User
from app.schemas.common import PaginatedResponse
from app.schemas.sla_rule import SlaRuleCreate, SlaRuleResponse, SlaRuleUpdate

router = APIRouter(prefix="/sla-rules", tags=["SLA规则"])


@router.get("", response_model=PaginatedResponse[SlaRuleResponse])
async def list_sla_rules(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    is_active: bool | None = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """获取SLA规则列表"""
    query = select(SlaRule)
    if is_active is not None:
        query = query.where(SlaRule.is_active == is_active)

    count_query = select(func.count()).select_from(query.subquery())
    total = (await db.execute(count_query)).scalar() or 0

    offset = (page - 1) * page_size
    query = query.order_by(SlaRule.created_at.desc()).offset(offset).limit(page_size)
    result = await db.execute(query)
    rules = result.scalars().all()

    total_pages = (total + page_size - 1) // page_size
    return PaginatedResponse(
        items=[SlaRuleResponse.model_validate(r) for r in rules],
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.post("", response_model=SlaRuleResponse, status_code=status.HTTP_201_CREATED)
async def create_sla_rule(
    rule_in: SlaRuleCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_admin),
):
    """创建SLA规则（仅管理员）"""
    rule = SlaRule(**rule_in.model_dump())
    db.add(rule)
    await db.flush()
    await db.refresh(rule)
    return rule


@router.get("/{rule_id}", response_model=SlaRuleResponse)
async def get_sla_rule(
    rule_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """获取SLA规则详情"""
    result = await db.execute(select(SlaRule).where(SlaRule.id == rule_id))
    rule = result.scalar_one_or_none()
    if not rule:
        raise HTTPException(status_code=404, detail="SLA规则不存在")
    return rule


@router.put("/{rule_id}", response_model=SlaRuleResponse)
async def update_sla_rule(
    rule_id: UUID,
    rule_in: SlaRuleUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_admin),
):
    """更新SLA规则（仅管理员）"""
    result = await db.execute(select(SlaRule).where(SlaRule.id == rule_id))
    rule = result.scalar_one_or_none()
    if not rule:
        raise HTTPException(status_code=404, detail="SLA规则不存在")

    update_data = rule_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(rule, field, value)

    await db.flush()
    await db.refresh(rule)
    return rule


@router.delete("/{rule_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_sla_rule(
    rule_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_admin),
):
    """删除SLA规则（仅管理员）"""
    result = await db.execute(select(SlaRule).where(SlaRule.id == rule_id))
    rule = result.scalar_one_or_none()
    if not rule:
        raise HTTPException(status_code=404, detail="SLA规则不存在")
    await db.delete(rule)
