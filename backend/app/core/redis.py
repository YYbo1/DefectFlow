"""
Redis 连接管理
"""

from redis.asyncio import Redis, from_url

from app.core.config import settings

# 全局 Redis 实例
redis_client: Redis | None = None


async def init_redis() -> Redis:
    """初始化 Redis 连接"""
    global redis_client
    redis_client = from_url(
        settings.REDIS_URL,
        encoding="utf-8",
        decode_responses=True,
    )
    # 测试连接
    await redis_client.ping()
    return redis_client


async def close_redis() -> None:
    """关闭 Redis 连接"""
    global redis_client
    if redis_client is not None:
        await redis_client.close()
        redis_client = None


def get_redis() -> Redis:
    """获取当前 Redis 客户端实例"""
    if redis_client is None:
        raise RuntimeError("Redis 尚未初始化，请先调用 init_redis()")
    return redis_client
