"""
监管云数据同步服务
"""

from datetime import datetime
from typing import Any, Dict, List, Optional

import httpx
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.models.ticket import Ticket


class SyncService:
    """监管云数据同步服务"""

    def __init__(self, db: AsyncSession):
        self.db = db
        self.base_url = settings.SUPERVISION_API_URL
        self.api_key = settings.SUPERVISION_API_KEY
        self.api_secret = settings.SUPERVISION_API_SECRET

    async def sync_tickets_from_supervision(self) -> Dict[str, int]:
        """
        从监管云拉取工单数据并同步到本地
        返回同步统计：{created: n, updated: n, skipped: n}
        """
        stats = {"created": 0, "updated": 0, "skipped": 0, "errors": 0}

        try:
            # 获取监管云工单列表
            remote_tickets = await self._fetch_remote_tickets()

            for remote in remote_tickets:
                try:
                    await self._sync_single_ticket(remote, stats)
                except Exception:
                    stats["errors"] += 1

        except Exception as e:
            # TODO: 记录同步错误日志
            raise

        return stats

    async def push_ticket_to_supervision(self, ticket_id) -> bool:
        """
        将本地工单状态推送回监管云
        """
        # TODO: 实现推送逻辑
        return False

    async def _fetch_remote_tickets(
        self, page: int = 1, page_size: int = 100
    ) -> List[Dict[str, Any]]:
        """从监管云 API 获取工单列表"""
        if not self.base_url:
            return []

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                resp = await client.get(
                    f"{self.base_url}/api/tickets",
                    headers=self._get_auth_headers(),
                    params={"page": page, "page_size": page_size},
                )
                resp.raise_for_status()
                data = resp.json()
                return data.get("items", [])
        except Exception:
            # TODO: 日志记录
            return []

    async def _sync_single_ticket(
        self, remote_data: Dict[str, Any], stats: Dict[str, int]
    ) -> None:
        """同步单个工单"""
        external_id = remote_data.get("id")
        if not external_id:
            stats["skipped"] += 1
            return

        # 查找本地是否已存在
        result = await self.db.execute(
            select(Ticket).where(Ticket.external_id == str(external_id))
        )
        existing = result.scalar_one_or_none()

        if existing:
            # TODO: 更新已有工单
            stats["updated"] += 1
        else:
            # TODO: 创建新工单
            stats["created"] += 1

    def _get_auth_headers(self) -> Dict[str, str]:
        """生成 API 认证头"""
        # TODO: 根据监管云实际的认证方式实现
        return {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
