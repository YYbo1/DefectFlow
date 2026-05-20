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
  Message,
  Tag,
} from '@arco-design/web-react';
import { IconPlus, IconEdit } from '@arco-design/web-react/icon';
import { PRIORITY_LABELS } from '@/utils/constants';

const AdminSLAConfig: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: '规则名称', dataIndex: 'name', key: 'name' },
    { title: '适用优先级', dataIndex: 'priority', key: 'priority', render: (p: string) => <Tag>{PRIORITY_LABELS[p]}</Tag> },
    { title: '响应时限', dataIndex: 'responseTimeMinutes', key: 'responseTime', render: (v: number) => `${v} 分钟` },
    { title: '解决时限', dataIndex: 'resolveTimeMinutes', key: 'resolveTime', render: (v: number) => v >= 60 ? `${v / 60} 小时` : `${v} 分钟` },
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
    { id: 1, name: 'P0 紧急响应', priority: 'P0', responseTimeMinutes: 15, resolveTimeMinutes: 240, isActive: true },
    { id: 2, name: 'P1 高优响应', priority: 'P1', responseTimeMinutes: 30, resolveTimeMinutes: 480, isActive: true },
    { id: 3, name: 'P2 标准响应', priority: 'P2', responseTimeMinutes: 60, resolveTimeMinutes: 1440, isActive: true },
    { id: 4, name: 'P3 低优响应', priority: 'P3', responseTimeMinutes: 120, resolveTimeMinutes: 4320, isActive: true },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>SLA 配置</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => setModalVisible(true)}>
          新增规则
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={mockData} rowKey="id" pagination={false} />
      </Card>

      <Modal
        title="新增 SLA 规则"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => { Message.success('创建成功'); setModalVisible(false); }}
        style={{ width: 520 }}
      >
        <Form form={form} layout="vertical">
          <Form.Item field="name" label="规则名称" rules={[{ required: true }]}>
            <Input placeholder="请输入规则名称" />
          </Form.Item>
          <Form.Item field="priority" label="适用优先级" rules={[{ required: true }]}>
            <Select placeholder="选择优先级">
              {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
                <Select.Option key={key} value={key}>{label}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item field="responseTimeMinutes" label="响应时限（分钟）" rules={[{ required: true }]}>
            <InputNumber placeholder="响应时限" min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item field="resolveTimeMinutes" label="解决时限（分钟）" rules={[{ required: true }]}>
            <InputNumber placeholder="解决时限" min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item field="isActive" label="是否启用" triggerPropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminSLAConfig;
