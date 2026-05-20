import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  Card,
  Typography,
  Space,
  Input,
  Select,
  Tag,
  Button,
} from '@arco-design/web-react';
import { IconSearch } from '@arco-design/web-react/icon';
import PriorityTag from '@/components/PriorityTag';
import { formatDateTime } from '@/utils/format';

const Defects: React.FC = () => {
  const navigate = useNavigate();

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
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: string) => <PriorityTag priority={priority} />,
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
      title: '关联版本',
      dataIndex: 'versionName',
      key: 'versionName',
      width: 100,
    },
    {
      title: '遗留天数',
      dataIndex: 'daysOpen',
      key: 'daysOpen',
      width: 100,
      render: (days: number) => (
        <Tag color={days > 30 ? 'red' : days > 14 ? 'orange' : 'blue'}>
          {days} 天
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 170,
      render: (date: string) => formatDateTime(date),
    },
  ];

  const mockData = [
    { id: 856, title: '高速场景GPS定位不准', priority: 'P1', assigneeName: '张三', departmentName: '感知算法组', versionName: 'v2.4.0', daysOpen: 45, createdAt: '2026-04-05T10:00:00' },
    { id: 901, title: '极端天气下感知降级策略不完善', priority: 'P1', assigneeName: '李四', departmentName: '感知算法组', versionName: 'v2.4.0', daysOpen: 32, createdAt: '2026-04-18T09:00:00' },
    { id: 935, title: '多车协同通信偶发超时', priority: 'P2', assigneeName: '王五', departmentName: '车端系统组', versionName: 'v2.5.0', daysOpen: 21, createdAt: '2026-04-29T14:00:00' },
    { id: 967, title: '仿真环境与实车行为差异大', priority: 'P2', assigneeName: '赵六', departmentName: '数据平台组', versionName: 'v2.5.0', daysOpen: 14, createdAt: '2026-05-06T11:00:00' },
    { id: 988, title: '地图数据更新延迟', priority: 'P3', assigneeName: '孙七', departmentName: '地图引擎组', versionName: 'v2.5.0', daysOpen: 8, createdAt: '2026-05-12T16:00:00' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>遗留缺陷</Typography.Title>
      </div>
      <Card>
        <Space style={{ marginBottom: 16 }} size={12}>
          <Input prefix={<IconSearch />} placeholder="搜索缺陷..." style={{ width: 250 }} allowClear />
          <Select placeholder="优先级" style={{ width: 130 }} allowClear>
            <Select.Option value="P0">P0</Select.Option>
            <Select.Option value="P1">P1</Select.Option>
            <Select.Option value="P2">P2</Select.Option>
            <Select.Option value="P3">P3</Select.Option>
          </Select>
          <Select placeholder="部门" style={{ width: 150 }} allowClear>
            <Select.Option value={1}>感知算法组</Select.Option>
            <Select.Option value={2}>规划决策组</Select.Option>
            <Select.Option value={3}>数据平台组</Select.Option>
          </Select>
          <Select placeholder="版本" style={{ width: 130 }} allowClear>
            <Select.Option value="v2.4.0">v2.4.0</Select.Option>
            <Select.Option value="v2.5.0">v2.5.0</Select.Option>
          </Select>
        </Space>
        <Table
          columns={columns}
          data={mockData}
          rowKey="id"
          pagination={{ pageSize: 20, showTotal: true }}
        />
      </Card>
    </div>
  );
};

export default Defects;
