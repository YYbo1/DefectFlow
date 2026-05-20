import React from 'react';
import {
  Card,
  Typography,
  Grid,
  Tag,
  Progress,
  Table,
  Space,
  Button,
} from '@arco-design/web-react';
import { IconPlus } from '@arco-design/web-react/icon';
import { VERSION_STATUS_LABELS } from '@/utils/constants';

const { Row, Col } = Grid;

const Versions: React.FC = () => {
  const versions = [
    {
      id: 1,
      name: 'v2.6.0',
      status: 'planning',
      plannedDate: '2026-07-01',
      ticketCount: 12,
      resolvedCount: 0,
      description: '新一代感知融合算法迭代',
    },
    {
      id: 2,
      name: 'v2.5.0',
      status: 'developing',
      plannedDate: '2026-06-01',
      ticketCount: 28,
      resolvedCount: 18,
      description: '高速场景稳定性提升',
    },
    {
      id: 3,
      name: 'v2.4.0',
      status: 'testing',
      plannedDate: '2026-05-25',
      ticketCount: 35,
      resolvedCount: 32,
      description: '车端系统性能优化',
    },
    {
      id: 4,
      name: 'v2.3.0',
      status: 'released',
      plannedDate: '2026-04-15',
      releaseDate: '2026-04-18',
      ticketCount: 40,
      resolvedCount: 40,
      description: '基础框架升级',
    },
  ];

  const statusColors: Record<string, string> = {
    planning: 'blue',
    developing: 'orange',
    testing: 'purple',
    released: 'green',
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>版本视图</Typography.Title>
        <Button type="primary" icon={<IconPlus />}>新建版本</Button>
      </div>

      <Row gutter={[16, 16]}>
        {versions.map((version) => (
          <Col span={12} key={version.id}>
            <Card hoverable>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Space>
                  <Typography.Title heading={6} style={{ margin: 0 }}>{version.name}</Typography.Title>
                  <Tag color={statusColors[version.status]}>{VERSION_STATUS_LABELS[version.status]}</Tag>
                </Space>
                <Typography.Text type="secondary">
                  计划：{version.plannedDate}
                </Typography.Text>
              </div>
              <Typography.Paragraph type="secondary" style={{ marginBottom: 12 }}>
                {version.description}
              </Typography.Paragraph>
              <div style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>完成进度</span>
                  <span>{version.resolvedCount}/{version.ticketCount}</span>
                </div>
                <Progress
                  percent={version.ticketCount > 0 ? Math.round((version.resolvedCount / version.ticketCount) * 100) : 0}
                  status={version.resolvedCount === version.ticketCount ? 'success' : 'normal'}
                />
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Versions;
