import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  Card,
  Button,
  Space,
  Input,
  Select,
  DatePicker,
  Typography,
} from '@arco-design/web-react';
import { IconPlus, IconSearch, IconFilter, IconDownload } from '@arco-design/web-react/icon';
import TicketStatusTag from '@/components/TicketStatusTag';
import PriorityTag from '@/components/PriorityTag';
import SLACountdown from '@/components/SLACountdown';
import {
  TICKET_STATUS_LABELS,
  PRIORITY_LABELS,
  TICKET_TYPE_LABELS,
  TICKET_SOURCE_LABELS,
} from '@/utils/constants';
import { formatDateTime } from '@/utils/format';

const { RangePicker } = DatePicker;

const TicketList: React.FC = () => {
  const navigate = useNavigate();
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);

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
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 80,
      render: (type: string) => TICKET_TYPE_LABELS[type] || type,
    },
    {
      title: '来源',
      dataIndex: 'source',
      key: 'source',
      width: 100,
      render: (source: string) => TICKET_SOURCE_LABELS[source] || source,
    },
    {
      title: '负责人',
      dataIndex: 'assigneeName',
      key: 'assigneeName',
      width: 100,
    },
    {
      title: '部门',
      dataIndex: 'departmentName',
      key: 'departmentName',
      width: 120,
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
      width: 170,
      render: (date: string) => formatDateTime(date),
      sorter: true,
    },
  ];

  const mockData = [
    { id: 1001, title: '车辆定位偏移问题', status: 'in_progress', priority: 'P1', type: 'bug', source: 'internal', assigneeName: '张三', departmentName: '感知算法组', slaDeadline: '2026-05-22T18:00:00', createdAt: '2026-05-19T10:30:00' },
    { id: 1002, title: '传感器数据异常中断', status: 'pending', priority: 'P0', type: 'bug', source: 'monitoring', assigneeName: '', departmentName: '数据平台组', slaDeadline: '2026-05-20T12:00:00', createdAt: '2026-05-19T09:15:00' },
    { id: 1003, title: '地图渲染性能优化', status: 'assigned', priority: 'P2', type: 'optimization', source: 'internal', assigneeName: '李四', departmentName: '地图引擎组', slaDeadline: '2026-05-25T18:00:00', createdAt: '2026-05-18T14:20:00' },
    { id: 1004, title: '日志采集模块内存泄漏', status: 'resolved', priority: 'P1', type: 'bug', source: 'internal', assigneeName: '王五', departmentName: '基础架构组', createdAt: '2026-05-17T11:00:00' },
    { id: 1005, title: '客户反馈路径规划异常', status: 'in_progress', priority: 'P1', type: 'bug', source: 'customer', assigneeName: '赵六', departmentName: '规划决策组', slaDeadline: '2026-05-21T18:00:00', createdAt: '2026-05-16T16:45:00' },
    { id: 1006, title: '新增OTA升级接口', status: 'assigned', priority: 'P2', type: 'feature', source: 'internal', assigneeName: '孙七', departmentName: '车端系统组', slaDeadline: '2026-05-28T18:00:00', createdAt: '2026-05-15T09:30:00' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>工单列表</Typography.Title>
        <Space>
          <Button icon={<IconDownload />}>导出</Button>
          <Button type="primary" icon={<IconPlus />} onClick={() => navigate('/tickets/new')}>
            创建工单
          </Button>
        </Space>
      </div>
      <Card>
        <Space style={{ marginBottom: 16 }} size={12} wrap>
          <Input
            prefix={<IconSearch />}
            placeholder="搜索工单编号、标题..."
            style={{ width: 280 }}
            allowClear
          />
          <Select placeholder="状态" style={{ width: 130 }} allowClear>
            {Object.entries(TICKET_STATUS_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
          <Select placeholder="优先级" style={{ width: 130 }} allowClear>
            {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
          <Select placeholder="类型" style={{ width: 120 }} allowClear>
            {Object.entries(TICKET_TYPE_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
          <Select placeholder="来源" style={{ width: 130 }} allowClear>
            {Object.entries(TICKET_SOURCE_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
          <RangePicker style={{ width: 280 }} placeholder={['开始日期', '结束日期']} />
          <Button
            icon={<IconFilter />}
            onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
          >
            高级筛选
          </Button>
        </Space>
        <Table
          columns={columns}
          data={mockData}
          rowKey="id"
          scroll={{ x: 1400 }}
          pagination={{ pageSize: 20, showTotal: true, sizeCanChange: true, showJumper: true }}
        />
      </Card>
    </div>
  );
};

export default TicketList;
