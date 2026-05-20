"""
腾讯云 COS 操作服务
"""

from datetime import datetime, timedelta
from typing import Optional

from app.core.config import settings


class CosService:
    """腾讯云 COS 文件操作服务"""

    def __init__(self):
        self.secret_id = settings.COS_SECRET_ID
        self.secret_key = settings.COS_SECRET_KEY
        self.bucket = settings.COS_BUCKET
        self.region = settings.COS_REGION

    def _get_client(self):
        """获取 COS 客户端"""
        # 延迟导入，避免未安装 SDK 时报错
        from qcloud_cos import CosConfig, CosS3Client

        config = CosConfig(
            Region=self.region,
            SecretId=self.secret_id,
            SecretKey=self.secret_key,
        )
        return CosS3Client(config)

    async def generate_presigned_upload_url(
        self,
        object_key: str,
        expires: int = 3600,
    ) -> str:
        """
        生成预签名上传 URL
        前端可直接使用此 URL 上传文件到 COS
        """
        client = self._get_client()
        url = client.get_presigned_url(
            Method="PUT",
            Bucket=self.bucket,
            Key=object_key,
            Expired=expires,
        )
        return url

    async def generate_presigned_download_url(
        self,
        object_key: str,
        expires: int = 3600,
    ) -> str:
        """
        生成预签名下载 URL
        """
        client = self._get_client()
        url = client.get_presigned_url(
            Method="GET",
            Bucket=self.bucket,
            Key=object_key,
            Expired=expires,
        )
        return url

    async def delete_object(self, object_key: str) -> bool:
        """删除 COS 上的对象"""
        try:
            client = self._get_client()
            client.delete_object(
                Bucket=self.bucket,
                Key=object_key,
            )
            return True
        except Exception:
            return False

    async def check_object_exists(self, object_key: str) -> bool:
        """检查对象是否存在"""
        try:
            client = self._get_client()
            client.head_object(
                Bucket=self.bucket,
                Key=object_key,
            )
            return True
        except Exception:
            return False

    def build_object_key(
        self,
        ticket_id: str,
        file_name: str,
        file_type: str = "attachment",
    ) -> str:
        """
        生成 COS 对象 key
        格式：tickets/{ticket_id}/{file_type}/{timestamp}_{file_name}
        """
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        return f"tickets/{ticket_id}/{file_type}/{timestamp}_{file_name}"
