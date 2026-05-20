import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  Card,
  Button,
  Space,
  Input,
  Typography,
  Tag,
  Empty,
} from '@arco-design/web-react';
import { IconPlus, IconSearch } from '@arco-design/web-react/icon';
import TicketStatusTag from '@/components/TicketStatusTag';
import PriorityTag from '@/components/PriorityTag';
import { formatDateTime } from '@/utils/format';

const CustomerTickets: React.FC = () => {
  const navigate = useNavigate();

  const columns = [
    {
      title: '工单编号',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (id: number) => `#${id}`,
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
      title: '提交时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (date: string) => formatDateTime(date),
    },
    {
      title: '最近更新',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 180,
      render: (date: string) => formatDateTime(date),
    },
  ];

  const mockData = [
    { id: 2001, title: '车辆远程控制响应延迟', status: 'in_progress', priority: 'P1', createdAt: '2026-05-18T09:00:00', updatedAt: '2026-05-20T10:30:00' },
    { id: 2002, title: '客户端 APP 无法查看轨迹', status: 'resolved', priority: 'P2', createdAt: '2026-05-15T14:00:00', updatedAt: '2026-05-19T16:00:00' },
  ];

  return (
    <div>
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>我的工单</Typography.Title>
        <Button type="primary" icon={<IconPlus />}>
          提交工单
        </Button>
      </div>
      <Card>
        <Space style={{ marginBottom: 16 }}>
          <Input prefix={<IconSearch />} placeholder="搜索工单..." style={{ width: 300 }} allowClear />
        </Space>
        <Table
          columns={columns}
          data={mockData}
          rowKey="id"
          pagination={{ pageSize: 10, showTotal: true }}
        />
      </Card>
    </div>
  );
};

export default CustomerTickets;
