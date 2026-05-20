import React from 'react';
import {
  Card,
  Typography,
  Grid,
  Statistic,
  Space,
  Select,
  Table,
  Progress,
} from '@arco-design/web-react';
import TicketStatusTag from '@/components/TicketStatusTag';
import PriorityTag from '@/components/PriorityTag';

const { Row, Col } = Grid;

const DepartmentBoard: React.FC = () => {
  const stats = [
    { title: '待处理', value: 8, suffix: '件' },
    { title: '处理中', value: 15, suffix: '件' },
    { title: '本周解决', value: 23, suffix: '件' },
    { title: 'SLA 达标率', value: 92.5, suffix: '%' },
  ];

  const memberData = [
    { id: 1, name: '张三', pending: 2, inProgress: 4, resolved: 8, rate: 95 },
    { id: 2, name: '李四', pending: 3, inProgress: 3, resolved: 6, rate: 88 },
    { id: 3, name: '王五', pending: 1, inProgress: 5, resolved: 10, rate: 96 },
    { id: 4, name: '赵六', pending: 2, inProgress: 3, resolved: 5, rate: 90 },
  ];

  const memberColumns = [
    { title: '成员', dataIndex: 'name', key: 'name' },
    { title: '待处理', dataIndex: 'pending', key: 'pending' },
    { title: '处理中', dataIndex: 'inProgress', key: 'inProgress' },
    { title: '已解决', dataIndex: 'resolved', key: 'resolved' },
    {
      title: 'SLA 达标率',
      dataIndex: 'rate',
      key: 'rate',
      render: (rate: number) => <Progress percent={rate} size="small" style={{ width: 120 }} />,
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>部门看板</Typography.Title>
        <Select defaultValue={1} style={{ width: 180 }}>
          <Select.Option value={1}>感知算法组</Select.Option>
          <Select.Option value={2}>规划决策组</Select.Option>
          <Select.Option value={3}>数据平台组</Select.Option>
        </Select>
      </div>

      <Row gutter={16} style={{ marginBottom: 16 }}>
        {stats.map((item, index) => (
          <Col span={6} key={index}>
            <Card>
              <Statistic title={item.title} value={item.value} suffix={item.suffix} />
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="成员工作量" style={{ marginBottom: 16 }}>
        <Table
          columns={memberColumns}
          data={memberData}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default DepartmentBoard;
