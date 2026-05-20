"""
API v1 路由汇总
"""

from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.tickets import router as tickets_router
from app.api.v1.versions import router as versions_router
from app.api.v1.sla import router as sla_router
from app.api.v1.departments import router as departments_router
from app.api.v1.users import router as users_router
from app.api.v1.notifications import router as notifications_router
from app.api.v1.quality import router as quality_router
from app.api.v1.integration import router as integration_router

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(auth_router)
api_router.include_router(tickets_router)
api_router.include_router(versions_router)
api_router.include_router(sla_router)
api_router.include_router(departments_router)
api_router.include_router(users_router)
api_router.include_router(notifications_router)
api_router.include_router(quality_router)
api_router.include_router(integration_router)
