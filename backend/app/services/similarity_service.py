"""
AI 相似度匹配服务 - 抽象接口
"""

from abc import ABC, abstractmethod
from typing import List, Optional
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings


class SimilarityResult:
    """相似工单结果"""

    def __init__(self, ticket_id: UUID, title: str, score: float):
        self.ticket_id = ticket_id
        self.title = title
        self.score = score  # 相似度得分 0~1


class BaseSimilarityService(ABC):
    """相似度匹配抽象基类"""

    @abstractmethod
    async def find_similar(
        self, title: str, description: Optional[str] = None, top_k: int = 5
    ) -> List[SimilarityResult]:
        """查找相似工单"""
        ...

    @abstractmethod
    async def index_ticket(
        self, ticket_id: UUID, title: str, description: Optional[str] = None
    ) -> None:
        """将工单加入向量索引"""
        ...


class NoopSimilarityService(BaseSimilarityService):
    """空实现 - AI 服务未配置时使用"""

    async def find_similar(
        self, title: str, description: Optional[str] = None, top_k: int = 5
    ) -> List[SimilarityResult]:
        return []

    async def index_ticket(
        self, ticket_id: UUID, title: str, description: Optional[str] = None
    ) -> None:
        pass


class AISimilarityService(BaseSimilarityService):
    """
    基于 AI API 的相似度服务
    可对接 OpenAI Embeddings / 本地模型等
    """

    def __init__(self):
        self.api_key = settings.AI_API_KEY
        self.api_url = settings.AI_API_URL

    async def find_similar(
        self, title: str, description: Optional[str] = None, top_k: int = 5
    ) -> List[SimilarityResult]:
        """通过 embedding 查找相似工单"""
        # TODO: 实现向量检索逻辑
        # 1. 调用 AI API 获取文本 embedding
        # 2. 与已索引的工单 embedding 计算余弦相似度
        # 3. 返回 top_k 结果
        return []

    async def index_ticket(
        self, ticket_id: UUID, title: str, description: Optional[str] = None
    ) -> None:
        """生成 embedding 并存储"""
        # TODO: 实现 embedding 生成和存储
        pass


def get_similarity_service() -> BaseSimilarityService:
    """工厂函数，根据配置返回对应的相似度服务实例"""
    if settings.AI_SERVICE_TYPE == "none":
        return NoopSimilarityService()
    else:
        return AISimilarityService()
