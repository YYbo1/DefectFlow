"""
应用配置模块 - 使用 pydantic-settings 管理所有环境变量
"""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """全局配置，从环境变量或 .env 文件读取"""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    # ---- 应用基础 ----
    APP_NAME: str = "工单管理平台"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False
    LOG_LEVEL: str = "INFO"

    # ---- 数据库 ----
    DATABASE_URL: str = "postgresql+asyncpg://postgres:password@localhost:5432/ticket_db"

    # ---- Redis ----
    REDIS_URL: str = "redis://localhost:6379/0"

    # ---- 安全/JWT ----
    SECRET_KEY: str = "change-me-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # ---- 腾讯云 COS ----
    COS_SECRET_ID: str = ""
    COS_SECRET_KEY: str = ""
    COS_BUCKET: str = ""
    COS_REGION: str = "ap-guangzhou"

    # ---- 钉钉 ----
    DINGTALK_APP_KEY: str = ""
    DINGTALK_APP_SECRET: str = ""
    DINGTALK_AGENT_ID: str = ""

    # ---- AI 服务（预留抽象） ----
    AI_SERVICE_TYPE: str = "none"  # none / openai / local
    AI_API_KEY: str = ""
    AI_API_URL: str = ""

    # ---- 监管云 API ----
    SUPERVISION_API_URL: str = ""
    SUPERVISION_API_KEY: str = ""
    SUPERVISION_API_SECRET: str = ""

    # ---- Celery ----
    CELERY_BROKER_URL: str = "redis://localhost:6379/1"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/2"


# 单例
settings = Settings()
