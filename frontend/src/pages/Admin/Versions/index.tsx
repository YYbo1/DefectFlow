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
  DatePicker,
  Select,
  Tag,
  Message,
  Popconfirm,
} from '@arco-design/web-react';
import { IconPlus, IconEdit, IconDelete } from '@arco-design/web-react/icon';
import { VERSION_STATUS_LABELS } from '@/utils/constants';

const AdminVersions: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const statusColors: Record<string, string> = {
    planning: 'blue',
    developing: 'orange',
    testing: 'purple',
    released: 'green',
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '版本号', dataIndex: 'name', key: 'name' },
    { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s: string) => <Tag color={statusColors[s]}>{VERSION_STATUS_LABELS[s]}</Tag> },
    { title: '计划日期', dataIndex: 'plannedDate', key: 'plannedDate' },
    { title: '发布日期', dataIndex: 'releaseDate', key: 'releaseDate', render: (d: string) => d || '-' },
    { title: '工单数', dataIndex: 'ticketCount', key: 'ticketCount', width: 80 },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: () => (
        <Space>
          <Button type="text" size="small" icon={<IconEdit />}>编辑</Button>
          <Popconfirm title="确认删除？" onOk={() => Message.success('删除成功')}>
            <Button type="text" size="small" status="danger" icon={<IconDelete />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const mockData = [
    { id: 1, name: 'v2.6.0', description: '新一代感知融合算法迭代', status: 'planning', plannedDate: '2026-07-01', releaseDate: '', ticketCount: 12 },
    { id: 2, name: 'v2.5.0', description: '高速场景稳定性提升', status: 'developing', plannedDate: '2026-06-01', releaseDate: '', ticketCount: 28 },
    { id: 3, name: 'v2.4.0', description: '车端系统性能优化', status: 'testing', plannedDate: '2026-05-25', releaseDate: '', ticketCount: 35 },
    { id: 4, name: 'v2.3.0', description: '基础框架升级', status: 'released', plannedDate: '2026-04-15', releaseDate: '2026-04-18', ticketCount: 40 },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>版本管理</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => setModalVisible(true)}>
          新增版本
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={mockData} rowKey="id" pagination={false} />
      </Card>

      <Modal
        title="新增版本"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => { Message.success('创建成功'); setModalVisible(false); }}
      >
        <Form form={form} layout="vertical">
          <Form.Item field="name" label="版本号" rules={[{ required: true }]}>
            <Input placeholder="例如：v2.6.0" />
          </Form.Item>
          <Form.Item field="description" label="描述">
            <Input.TextArea placeholder="版本描述" />
          </Form.Item>
          <Form.Item field="status" label="状态" rules={[{ required: true }]}>
            <Select placeholder="选择状态">
              {Object.entries(VERSION_STATUS_LABELS).map(([key, label]) => (
                <Select.Option key={key} value={key}>{label}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item field="plannedDate" label="计划日期" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminVersions;
