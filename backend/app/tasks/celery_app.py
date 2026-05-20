"""
Celery 应用配置
"""

from celery import Celery
from celery.schedules import crontab

from app.core.config import settings

# 创建 Celery 实例
celery_app = Celery(
    "ticket_platform",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND,
)

# Celery 配置
celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="Asia/Shanghai",
    enable_utc=True,
    # 任务结果过期时间（秒）
    result_expires=3600,
    # 任务重试配置
    task_acks_late=True,
    task_reject_on_worker_lost=True,
    worker_prefetch_multiplier=1,
)

# 自动发现任务模块
celery_app.autodiscover_tasks([
    "app.tasks.notification_tasks",
    "app.tasks.sync_tasks",
    "app.tasks.sla_tasks",
    "app.tasks.reminder_tasks",
])

# 定时任务调度（Beat）
celery_app.conf.beat_schedule = {
    # 每 30 分钟检查一次 SLA 超时
    "check-sla-breaches": {
        "task": "app.tasks.sla_tasks.check_sla_breaches",
        "schedule": crontab(minute="*/30"),
    },
    # 每小时从监管云同步数据
    "sync-supervision-data": {
        "task": "app.tasks.sync_tasks.sync_supervision_data",
        "schedule": crontab(minute=0),  # 每小时整点执行
    },
    # 每天早上 9 点发送催跟提醒
    "daily-reminder": {
        "task": "app.tasks.reminder_tasks.send_daily_reminders",
        "schedule": crontab(hour=9, minute=0),
    },
}
