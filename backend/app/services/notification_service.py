"""
通知服务 - 站内通知 + 钉钉 + 邮件
"""

from typing import Optional
from uuid import UUID

import httpx
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.models.notification import Notification


class NotificationService:
    """通知发送服务，支持多渠道"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def send_in_app(
        self,
        user_id: UUID,
        title: str,
        content: Optional[str] = None,
        notification_type: str = "系统通知",
        related_ticket_id: Optional[UUID] = None,
    ) -> Notification:
        """发送站内通知"""
        notification = Notification(
            user_id=user_id,
            title=title,
            content=content,
            notification_type=notification_type,
            related_ticket_id=related_ticket_id,
        )
        self.db.add(notification)
        await self.db.flush()
        return notification

    async def send_dingtalk(
        self,
        dingtalk_user_id: str,
        title: str,
        content: str,
    ) -> bool:
        """
        发送钉钉工作通知
        通过钉钉开放平台 API 推送消息
        """
        if not settings.DINGTALK_APP_KEY:
            return False

        try:
            # 获取 access_token
            access_token = await self._get_dingtalk_token()
            if not access_token:
                return False

            # 发送工作通知
            async with httpx.AsyncClient() as client:
                resp = await client.post(
                    "https://oapi.dingtalk.com/topapi/message/corpconversation/asyncsend_v2",
                    params={"access_token": access_token},
                    json={
                        "agent_id": settings.DINGTALK_AGENT_ID,
                        "userid_list": dingtalk_user_id,
                        "msg": {
                            "msgtype": "text",
                            "text": {"content": f"【{title}】\n{content}"},
                        },
                    },
                )
                result = resp.json()
                return result.get("errcode") == 0
        except Exception:
            # TODO: 记录日志
            return False

    async def send_email(
        self,
        to_email: str,
        subject: str,
        body: str,
    ) -> bool:
        """发送邮件通知"""
        # TODO: 实现邮件发送逻辑
        # 使用 emails 库发送
        return False

    async def notify_ticket_assigned(
        self,
        ticket_id: UUID,
        assignee_id: UUID,
        ticket_title: str,
    ) -> None:
        """工单分配通知"""
        await self.send_in_app(
            user_id=assignee_id,
            title="您有新的工单待接收",
            content=f"工单「{ticket_title}」已分配给您，请及时接收处理。",
            notification_type="工单分配",
            related_ticket_id=ticket_id,
        )

    async def notify_sla_warning(
        self,
        ticket_id: UUID,
        assignee_id: UUID,
        ticket_title: str,
        deadline: str,
    ) -> None:
        """SLA 即将超时预警通知"""
        await self.send_in_app(
            user_id=assignee_id,
            title="工单即将超时",
            content=f"工单「{ticket_title}」将于 {deadline} 超时，请尽快处理。",
            notification_type="SLA预警",
            related_ticket_id=ticket_id,
        )

    async def _get_dingtalk_token(self) -> Optional[str]:
        """获取钉钉 access_token"""
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.get(
                    "https://oapi.dingtalk.com/gettoken",
                    params={
                        "appkey": settings.DINGTALK_APP_KEY,
                        "appsecret": settings.DINGTALK_APP_SECRET,
                    },
                )
                data = resp.json()
                if data.get("errcode") == 0:
                    return data.get("access_token")
        except Exception:
            pass
        return None
