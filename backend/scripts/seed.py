"""
数据库初始化种子数据脚本
运行方式: python -m scripts.seed
"""

import asyncio
import uuid
from datetime import datetime, timezone

from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from app.core.config import settings
from app.core.security import get_password_hash
from app.models.base import Base
from app.models.user import User, UserRole, UserType
from app.models.department import Department
from app.models.sla_rule import SlaRule


async def seed_departments(session: AsyncSession) -> dict[str, uuid.UUID]:
    departments = [
        {"name": "研发部", "description": "负责产品研发"},
        {"name": "测试部", "description": "负责质量保障"},
        {"name": "售后部", "description": "负责客户支持"},
        {"name": "产品部", "description": "负责产品规划"},
        {"name": "IT运维部", "description": "负责基础设施运维"},
    ]

    dept_ids = {}
    for dept_data in departments:
        dept = Department(
            id=uuid.uuid4(),
            name=dept_data["name"],
            description=dept_data.get("description"),
        )
        session.add(dept)
        dept_ids[dept_data["name"]] = dept.id

    await session.flush()
    return dept_ids


async def seed_users(session: AsyncSession, dept_ids: dict[str, uuid.UUID]) -> None:
    users = [
        {
            "name": "系统管理员",
            "email": "admin@ticket.local",
            "phone": "13800000001",
            "role": UserRole.ADMIN,
            "user_type": UserType.INTERNAL,
            "department_id": dept_ids["IT运维部"],
            "password": "admin123456",
        },
        {
            "name": "研发负责人",
            "email": "dev_leader@ticket.local",
            "phone": "13800000002",
            "role": UserRole.DEPT_LEADER,
            "user_type": UserType.INTERNAL,
            "department_id": dept_ids["研发部"],
            "password": "leader123456",
        },
        {
            "name": "质量分析员",
            "email": "qa@ticket.local",
            "phone": "13800000003",
            "role": UserRole.QUALITY_ANALYST,
            "user_type": UserType.INTERNAL,
            "department_id": dept_ids["测试部"],
            "password": "qa123456",
        },
        {
            "name": "普通成员",
            "email": "member@ticket.local",
            "phone": "13800000004",
            "role": UserRole.MEMBER,
            "user_type": UserType.INTERNAL,
            "department_id": dept_ids["研发部"],
            "password": "member123456",
        },
        {
            "name": "外部客户A",
            "email": "customer_a@example.com",
            "phone": "13800000005",
            "role": UserRole.MEMBER,
            "user_type": UserType.EXTERNAL,
            "department_id": None,
            "password": "customer123456",
        },
    ]

    for user_data in users:
        password = user_data.pop("password")
        user = User(
            id=uuid.uuid4(),
            **user_data,
            hashed_password=get_password_hash(password),
            is_active=True,
        )
        session.add(user)

    await session.flush()


async def seed_sla_rules(session: AsyncSession) -> None:
    rules = [
        {
            "name": "系统默认",
            "tag": "default",
            "is_default": True,
            "description": "系统默认SLA规则",
            "p0_respond_minutes": 120,
            "p0_resolve_minutes": 480,
            "p1_respond_minutes": 480,
            "p1_resolve_minutes": 2880,
            "p2_respond_minutes": 1440,
            "p2_resolve_minutes": 4320,
            "p3_respond_minutes": 4320,
            "p3_resolve_minutes": 10080,
        },
        {
            "name": "VIP客户",
            "tag": "vip",
            "is_default": False,
            "description": "VIP客户专属SLA，响应更快",
            "p0_respond_minutes": 60,
            "p0_resolve_minutes": 240,
            "p1_respond_minutes": 240,
            "p1_resolve_minutes": 1440,
            "p2_respond_minutes": 480,
            "p2_resolve_minutes": 2880,
            "p3_respond_minutes": 1440,
            "p3_resolve_minutes": 4320,
        },
        {
            "name": "内部需求",
            "tag": "internal",
            "is_default": False,
            "description": "内部需求SLA，时限较宽松",
            "p0_respond_minutes": 240,
            "p0_resolve_minutes": 960,
            "p1_respond_minutes": 960,
            "p1_resolve_minutes": 4320,
            "p2_respond_minutes": 2880,
            "p2_resolve_minutes": 10080,
            "p3_respond_minutes": 10080,
            "p3_resolve_minutes": 20160,
        },
    ]

    for rule_data in rules:
        rule = SlaRule(id=uuid.uuid4(), **rule_data, is_active=True)
        session.add(rule)

    await session.flush()


async def main():
    engine = create_async_engine(settings.DATABASE_URL, echo=True)

    async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with async_session() as session:
        async with session.begin():
            print("=== 开始导入种子数据 ===")

            print("1. 创建部门...")
            dept_ids = await seed_departments(session)
            print(f"   创建了 {len(dept_ids)} 个部门")

            print("2. 创建用户...")
            await seed_users(session, dept_ids)
            print("   创建了 5 个用户")

            print("3. 创建 SLA 规则...")
            await seed_sla_rules(session)
            print("   创建了 3 条 SLA 规则")

            print("=== 种子数据导入完成 ===")
            print()
            print("测试账号:")
            print("  管理员:     admin@ticket.local / admin123456")
            print("  部门负责人:  dev_leader@ticket.local / leader123456")
            print("  质量分析员:  qa@ticket.local / qa123456")
            print("  普通成员:   member@ticket.local / member123456")
            print("  外部客户:   customer_a@example.com / customer123456")

    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())
