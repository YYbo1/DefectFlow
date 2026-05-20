"""
监管云定时同步任务
"""

from app.tasks.celery_app import celery_app


@celery_app.task(name="app.tasks.sync_tasks.sync_supervision_data")
def sync_supervision_data() -> dict:
    """
    定时从监管云同步工单数据
    由 Celery Beat 调度，默认每小时执行
    """
    import asyncio
    from app.core.database import async_session
    from app.services.sync_service import SyncService

    async def _sync():
        async with async_session() as db:
            service = SyncService(db)
            stats = await service.sync_tickets_from_supervision()
            await db.commit()
            return stats

    result = asyncio.run(_sync())
    return result


@celery_app.task(name="app.tasks.sync_tasks.push_ticket_status")
def push_ticket_status(ticket_id: str) -> bool:
    """
    将本地工单状态推送回监管云
    工单状态变更时触发
    """
    import asyncio
    from app.core.database import async_session
    from app.services.sync_service import SyncService

    async def _push():
        async with async_session() as db:
            service = SyncService(db)
            return await service.push_ticket_to_supervision(ticket_id)

    return asyncio.run(_push())
