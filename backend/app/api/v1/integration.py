"""
监管云集成路由
"""

from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_active_admin, get_current_user, get_db
from app.models.user import User
from app.schemas.common import MessageResponse

router = APIRouter(prefix="/integration", tags=["外部集成"])


@router.get("/supervision/config")
async def get_sync_config(
    current_user: User = Depends(get_current_active_admin),
):
    """
    获取监管云同步配置
    """
    # TODO: 从数据库或配置中读取同步配置
    return {
        "enabled": False,
        "sync_interval_minutes": 30,
        "last_sync_at": None,
        "sync_status": "idle",
    }


@router.put("/supervision/config", response_model=MessageResponse)
async def update_sync_config(
    config: dict,
    current_user: User = Depends(get_current_active_admin),
):
    """
    更新监管云同步配置（仅管理员）
    """
    # TODO: 保存配置到数据库
    return MessageResponse(message="配置更新成功")


@router.post("/supervision/sync", response_model=MessageResponse)
async def trigger_manual_sync(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_admin),
):
    """
    手动触发监管云数据同步（仅管理员）
    """
    # TODO: 调用 Celery 异步任务执行同步
    # from app.tasks.sync_tasks import sync_supervision_data
    # sync_supervision_data.delay()
    return MessageResponse(message="同步任务已触发，请稍后查看结果")


@router.get("/supervision/sync-history")
async def get_sync_history(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_admin),
):
    """
    获取同步历史记录
    """
    # TODO: 从数据库中查询同步日志
    return {
        "history": [],
    }
