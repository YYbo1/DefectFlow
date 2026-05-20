"""
异步通知任务
"""

from uuid import UUID

from app.tasks.celery_app import celery_app


@celery_app.task(name="app.tasks.notification_tasks.send_dingtalk_notification")
def send_dingtalk_notification(
    dingtalk_user_id: str,
    title: str,
    content: str,
) -> bool:
    """
    异步发送钉钉通知
    通过 Celery 异步执行，避免阻塞主流程
    """
    import asyncio
    from app.core.database import async_session
    from app.services.notification_service import NotificationService

    async def _send():
        async with async_session() as db:
            service = NotificationService(db)
            return await service.send_dingtalk(dingtalk_user_id, title, content)

    return asyncio.run(_send())


@celery_app.task(name="app.tasks.notification_tasks.send_email_notification")
def send_email_notification(
    to_email: str,
    subject: str,
    body: str,
) -> bool:
    """异步发送邮件通知"""
    import asyncio
    from app.core.database import async_session
    from app.services.notification_service import NotificationService

    async def _send():
        async with async_session() as db:
            service = NotificationService(db)
            return await service.send_email(to_email, subject, body)

    return asyncio.run(_send())


@celery_app.task(name="app.tasks.notification_tasks.send_ticket_notification")
def send_ticket_notification(
    user_id: str,
    ticket_id: str,
    notification_type: str,
    title: str,
    content: str,
) -> None:
    """
    综合通知任务 - 同时发送站内通知 + 钉钉/邮件
    """
    import asyncio
    from app.core.database import async_session
    from app.services.notification_service import NotificationService
    from app.models.user import User
    from sqlalchemy import select

    async def _notify():
        async with async_session() as db:
            service = NotificationService(db)

            # 发送站内通知
            await service.send_in_app(
                user_id=UUID(user_id),
                title=title,
                content=content,
                notification_type=notification_type,
                related_ticket_id=UUID(ticket_id),
            )

            # 查询用户信息以确定额外渠道
            result = await db.execute(
                select(User).where(User.id == UUID(user_id))
            )
            user = result.scalar_one_or_none()
            if user:
                # 钉钉通知
                if user.dingtalk_id:
                    await service.send_dingtalk(user.dingtalk_id, title, content)
                # 邮件通知
                if user.email:
                    await service.send_email(user.email, title, content)

            await db.commit()

    asyncio.run(_notify())
