import React, { useState } from 'react';
import {
  Card,
  Typography,
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Tag,
  Message,
} from '@arco-design/web-react';
import { IconPlus, IconEdit } from '@arco-design/web-react/icon';

const AdminAlerts: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: '预警名称', dataIndex: 'name', key: 'name' },
    { title: '指标', dataIndex: 'metric', key: 'metric' },
    { title: '条件', dataIndex: 'condition', key: 'condition' },
    { title: '阈值', dataIndex: 'threshold', key: 'threshold' },
    { title: '通知方式', dataIndex: 'notifyMethod', key: 'notifyMethod', render: (m: string) => <Tag>{m}</Tag> },
    {
      title: '状态',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (active: boolean) => <Tag color={active ? 'green' : 'gray'}>{active ? '启用' : '停用'}</Tag>,
    },
    {
      title: '操作',
      key: 'action',
      render: () => <Button type="text" size="small" icon={<IconEdit />}>编辑</Button>,
    },
  ];

  const mockData = [
    { id: 1, name: 'SLA 超时预警', metric: 'SLA 剩余时间', condition: '小于', threshold: '30分钟', notifyMethod: '站内信+邮件', isActive: true },
    { id: 2, name: '复发率预警', metric: '部门复发率', condition: '大于', threshold: '10%', notifyMethod: '站内信', isActive: true },
    { id: 3, name: 'P0 工单未响应', metric: 'P0 响应时间', condition: '大于', threshold: '15分钟', notifyMethod: '站内信+短信', isActive: true },
    { id: 4, name: '积压工单预警', metric: '待处理工单数', condition: '大于', threshold: '20件', notifyMethod: '站内信', isActive: true },
    { id: 5, name: '解决时长劣化', metric: '平均解决时长', condition: '环比上升', threshold: '20%', notifyMethod: '站内信+邮件', isActive: false },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>预警配置</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => setModalVisible(true)}>
          新增预警规则
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={mockData} rowKey="id" pagination={false} />
      </Card>

      <Modal
        title="新增预警规则"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => { Message.success('创建成功'); setModalVisible(false); }}
        style={{ width: 560 }}
      >
        <Form form={form} layout="vertical">
          <Form.Item field="name" label="预警名称" rules={[{ required: true }]}>
            <Input placeholder="请输入预警名称" />
          </Form.Item>
          <Form.Item field="metric" label="监控指标" rules={[{ required: true }]}>
            <Select placeholder="选择指标">
              <Select.Option value="sla_remaining">SLA 剩余时间</Select.Option>
              <Select.Option value="recurrence_rate">复发率</Select.Option>
              <Select.Option value="response_time">响应时间</Select.Option>
              <Select.Option value="pending_count">待处理工单数</Select.Option>
              <Select.Option value="resolve_time">平均解决时长</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item field="condition" label="触发条件" rules={[{ required: true }]}>
            <Select placeholder="选择条件">
              <Select.Option value="gt">大于</Select.Option>
              <Select.Option value="lt">小于</Select.Option>
              <Select.Option value="rise">环比上升</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item field="threshold" label="阈值" rules={[{ required: true }]}>
            <Input placeholder="请输入阈值" />
          </Form.Item>
          <Form.Item field="notifyMethod" label="通知方式" rules={[{ required: true }]}>
            <Select mode="multiple" placeholder="选择通知方式">
              <Select.Option value="site">站内信</Select.Option>
              <Select.Option value="email">邮件</Select.Option>
              <Select.Option value="sms">短信</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item field="isActive" label="是否启用" triggerPropName="checked">
            <Switch defaultChecked />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminAlerts;
