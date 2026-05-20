"""
分页工具
"""

from typing import Any, Generic, List, Sequence, TypeVar

from sqlalchemy import Select, func, select
from sqlalchemy.ext.asyncio import AsyncSession

T = TypeVar("T")


async def paginate(
    db: AsyncSession,
    query: Select,
    page: int = 1,
    page_size: int = 20,
) -> dict:
    """
    通用分页函数

    Args:
        db: 数据库 session
        query: SQLAlchemy 查询
        page: 页码（从 1 开始）
        page_size: 每页数量

    Returns:
        包含 items, total, page, page_size, total_pages 的字典
    """
    # 计算总数
    count_query = select(func.count()).select_from(query.subquery())
    total = (await db.execute(count_query)).scalar() or 0

    # 分页查询
    offset = (page - 1) * page_size
    paginated_query = query.offset(offset).limit(page_size)
    result = await db.execute(paginated_query)
    items = result.scalars().all()

    total_pages = (total + page_size - 1) // page_size

    return {
        "items": items,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
    }


def calc_total_pages(total: int, page_size: int) -> int:
    """计算总页数"""
    return (total + page_size - 1) // page_size
