import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  Card,
  Button,
  Space,
  Input,
  Select,
  Tag,
  Typography,
} from '@arco-design/web-react';
import { IconPlus, IconSearch } from '@arco-design/web-react/icon';
import TicketStatusTag from '@/components/TicketStatusTag';
import PriorityTag from '@/components/PriorityTag';
import SLACountdown from '@/components/SLACountdown';
import { TICKET_STATUS_LABELS, PRIORITY_LABELS } from '@/utils/constants';
import { formatDateTime } from '@/utils/format';

const MyTickets: React.FC = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<string | undefined>();

  const columns = [
    {
      title: '工单编号',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (id: number) => <a onClick={() => navigate(`/tickets/${id}`)}>#{id}</a>,
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => <TicketStatusTag status={status} />,
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: string) => <PriorityTag priority={priority} />,
    },
    {
      title: 'SLA',
      dataIndex: 'slaDeadline',
      key: 'sla',
      width: 160,
      render: (deadline: string) => deadline ? <SLACountdown deadline={deadline} /> : '-',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (date: string) => formatDateTime(date),
    },
  ];

  // 模拟数据
  const mockData = [
    { id: 1001, title: '车辆定位偏移问题', status: 'in_progress', priority: 'P1', slaDeadline: '2026-05-22T18:00:00', createdAt: '2026-05-19T10:30:00' },
    { id: 1002, title: '传感器数据异常中断', status: 'pending', priority: 'P0', slaDeadline: '2026-05-20T12:00:00', createdAt: '2026-05-19T09:15:00' },
    { id: 1003, title: '地图渲染性能优化', status: 'assigned', priority: 'P2', slaDeadline: '2026-05-25T18:00:00', createdAt: '2026-05-18T14:20:00' },
    { id: 1004, title: '日志采集模块内存泄漏', status: 'resolved', priority: 'P1', createdAt: '2026-05-17T11:00:00' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>我的工单</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => navigate('/tickets/new')}>
          创建工单
        </Button>
      </div>
      <Card>
        <Space style={{ marginBottom: 16 }} size={12}>
          <Input
            prefix={<IconSearch />}
            placeholder="搜索工单标题..."
            style={{ width: 280 }}
            allowClear
          />
          <Select
            placeholder="状态筛选"
            style={{ width: 150 }}
            allowClear
            value={statusFilter}
            onChange={setStatusFilter}
          >
            {Object.entries(TICKET_STATUS_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
          <Select placeholder="优先级" style={{ width: 130 }} allowClear>
            {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
        </Space>
        <Table
          columns={columns}
          data={mockData}
          rowKey="id"
          pagination={{ pageSize: 10, showTotal: true, sizeCanChange: true }}
        />
      </Card>
    </div>
  );
};

export default MyTickets;
