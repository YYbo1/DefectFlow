"""
安全模块 - JWT 令牌与密码哈希
"""

from datetime import datetime, timedelta, timezone

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import settings

# 密码哈希上下文
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ---------- 密码工具 ----------

def hash_password(plain: str) -> str:
    """对明文密码进行哈希"""
    return pwd_context.hash(plain)


def verify_password(plain: str, hashed: str) -> bool:
    """验证明文密码与哈希值是否匹配"""
    return pwd_context.verify(plain, hashed)


# ---------- JWT 工具 ----------

def create_access_token(
    data: dict,
    expires_delta: timedelta | None = None,
) -> str:
    """
    生成 JWT access token
    data 中应至少包含 {"sub": user_id}
    """
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def decode_access_token(token: str) -> dict | None:
    """
    解码并验证 JWT token，成功返回 payload，失败返回 None
    """
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        return payload
    except JWTError:
        return None
