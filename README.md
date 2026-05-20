# 工单管理平台

多部门协作工单管理平台，兼具质量闭环管理能力，集成监管云平台数据。

## 技术栈

| 层级 | 技术 |
|------|------|
| 后端 | Python + FastAPI |
| 数据库 | PostgreSQL |
| 缓存/队列 | Redis |
| 异步任务 | Celery |
| 前端 Web | React + TypeScript + Arco Design |
| 移动端 App | uni-app (Vue 3) |
| 对象存储 | 腾讯云 COS |
| 通知 | 钉钉 + 邮件 + 站内消息 |
| 部署 | 腾讯云 + Docker |

## 项目结构

```
project_gd/
├── backend/              # 后端 FastAPI
│   ├── app/
│   │   ├── api/v1/       # API 路由
│   │   ├── core/         # 配置、数据库、安全
│   │   ├── models/       # 数据库模型
│   │   ├── schemas/      # Pydantic 数据验证
│   │   ├── services/     # 业务逻辑层
│   │   ├── tasks/        # Celery 异步任务
│   │   └── utils/        # 工具函数
│   ├── alembic/          # 数据库迁移
│   └── tests/            # 测试
├── frontend/             # 前端 React Web
│   └── src/
│       ├── api/          # API 请求
│       ├── components/   # 公共组件
│       ├── hooks/        # 自定义 Hooks
│       ├── layouts/      # 布局组件
│       ├── pages/        # 页面
│       ├── stores/       # 状态管理
│       └── utils/        # 工具函数
├── mobile/               # 移动端 uni-app
│   ├── pages/            # 页面
│   ├── components/       # 组件
│   ├── api/              # API 请求
│   └── store/            # 状态管理
├── docs/                 # 文档
├── docker-compose.yml    # Docker 编排
└── README.md
```

## 快速开始

### 环境要求

- Python 3.11+
- Node.js 18+
- PostgreSQL 16+
- Redis 7+

### 1. 启动基础服务（Docker）

```bash
docker-compose up -d postgres redis
```

### 2. 启动后端

```bash
cd backend
cp .env.example .env   # 编辑 .env 配置
pip install -r requirements.txt
alembic upgrade head    # 数据库迁移
uvicorn app.main:app --reload
```

后端 API 文档：http://localhost:8000/docs

### 3. 启动前端 Web

```bash
cd frontend
npm install
npm run dev
```

前端页面：http://localhost:5173

### 4. 启动移动端

```bash
cd mobile
npm install
npm run dev:h5          # H5 模式
# npm run dev:mp-weixin # 微信小程序
# npm run dev:app       # App
```

### 5. 启动 Celery（异步任务）

```bash
cd backend
celery -A app.tasks.celery_app worker --loglevel=info
celery -A app.tasks.celery_app beat --loglevel=info
```

## 核心功能

- 工单全生命周期管理（创建、流转、验证、关闭）
- 监管云平台集成（问题同步 + bag 包下载）
- AI 复发检测（语义相似度匹配）
- SLA 管理（自定义规则 + 标签关联）
- 质量版本监测（劣化预警 + 趋势分析）
- 多渠道通知（站内 + 钉钉 + 邮件）
- 外部客户门户
