"""
SLA 超时检查定时任务
"""

from app.tasks.celery_app import celery_app


@celery_app.task(name="app.tasks.sla_tasks.check_sla_breaches")
def check_sla_breaches() -> dict:
    """
    定时检查 SLA 超时情况
    1. 找出已超时的工单，发送超时通知
    2. 找出即将超时的工单，发送预警通知
    """
    import asyncio
    from app.core.database import async_session
    from app.services.sla_service import SlaService
    from app.services.notification_service import NotificationService

    async def _check():
        stats = {"breached": 0, "warnings": 0}

        async with async_session() as db:
            sla_service = SlaService(db)
            notification_service = NotificationService(db)

            # 检查已超时的工单
            breached_tickets = await sla_service.check_sla_breaches()
            for ticket in breached_tickets:
                if ticket.assignee_id:
                    await notification_service.send_in_app(
                        user_id=ticket.assignee_id,
                        title="工单已超时",
                        content=f"工单「{ticket.title}」已超过 SLA 时限，请立即处理。",
                        notification_type="SLA超时",
                        related_ticket_id=ticket.id,
                    )
                    stats["breached"] += 1

            # 检查即将超时的工单（提前2小时预警）
            warning_tickets = await sla_service.check_sla_warnings(warning_hours=2)
            for ticket in warning_tickets:
                if ticket.assignee_id:
                    deadline_str = (
                        ticket.sla_resolve_deadline.strftime("%Y-%m-%d %H:%M")
                        if ticket.sla_resolve_deadline
                        else "未知"
                    )
                    await notification_service.notify_sla_warning(
                        ticket_id=ticket.id,
                        assignee_id=ticket.assignee_id,
                        ticket_title=ticket.title,
                        deadline=deadline_str,
                    )
                    stats["warnings"] += 1

            await db.commit()

        return stats

    return asyncio.run(_check())
