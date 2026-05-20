"""
催跟提醒定时任务
"""

from app.tasks.celery_app import celery_app


@celery_app.task(name="app.tasks.reminder_tasks.send_daily_reminders")
def send_daily_reminders() -> dict:
    """
    每日催跟提醒
    向有未处理工单的负责人发送汇总提醒
    """
    import asyncio
    from sqlalchemy import func, select
    from app.core.database import async_session
    from app.models.ticket import Ticket
    from app.models.user import User
    from app.services.notification_service import NotificationService

    async def _remind():
        stats = {"users_notified": 0, "tickets_covered": 0}

        async with async_session() as db:
            notification_service = NotificationService(db)

            # 查询每个处理人的待处理工单数
            query = (
                select(
                    Ticket.assignee_id,
                    func.count(Ticket.id).label("pending_count"),
                )
                .where(Ticket.status.in_(["待接收", "处理中"]))
                .where(Ticket.assignee_id.isnot(None))
                .group_by(Ticket.assignee_id)
            )
            result = await db.execute(query)

            for row in result.all():
                assignee_id = row.assignee_id
                pending_count = row.pending_count

                if pending_count > 0:
                    await notification_service.send_in_app(
                        user_id=assignee_id,
                        title="每日工单提醒",
                        content=f"您当前有 {pending_count} 个工单待跟进，请及时处理。",
                        notification_type="催跟提醒",
                    )
                    stats["users_notified"] += 1
                    stats["tickets_covered"] += pending_count

            await db.commit()

        return stats

    return asyncio.run(_remind())


@celery_app.task(name="app.tasks.reminder_tasks.send_overdue_reminder")
def send_overdue_reminder(ticket_id: str) -> None:
    """
    针对单个工单的催跟提醒
    超过截止时间后每天发送一次
    """
    import asyncio
    from uuid import UUID
    from sqlalchemy import select
    from app.core.database import async_session
    from app.models.ticket import Ticket
    from app.services.notification_service import NotificationService

    async def _remind():
        async with async_session() as db:
            result = await db.execute(
                select(Ticket).where(Ticket.id == UUID(ticket_id))
            )
            ticket = result.scalar_one_or_none()
            if not ticket or not ticket.assignee_id:
                return

            if ticket.status in ("已关闭", "待验证"):
                return

            notification_service = NotificationService(db)
            await notification_service.send_in_app(
                user_id=ticket.assignee_id,
                title="工单催跟提醒",
                content=f"工单「{ticket.title}」已超过截止时间，请尽快处理。",
                notification_type="催跟提醒",
                related_ticket_id=ticket.id,
            )
            await db.commit()

    asyncio.run(_remind())
