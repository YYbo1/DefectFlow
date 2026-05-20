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
  Switch,
  Tag,
  Message,
  Popconfirm,
  Descriptions,
} from '@arco-design/web-react';
import { IconPlus, IconEdit, IconDelete, IconSync, IconLink } from '@arco-design/web-react/icon';
import { formatDateTime } from '@/utils/format';

const AdminIntegration: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '接入端点', dataIndex: 'endpoint', key: 'endpoint', ellipsis: true },
    { title: '同步间隔', dataIndex: 'syncInterval', key: 'syncInterval', render: (v: number) => `${v} 分钟` },
    {
      title: '状态',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (active: boolean) => <Tag color={active ? 'green' : 'gray'}>{active ? '启用' : '停用'}</Tag>,
    },
    {
      title: '最近同步',
      dataIndex: 'lastSyncAt',
      key: 'lastSyncAt',
      render: (date: string, record: any) => (
        <Space>
          <span>{date ? formatDateTime(date) : '未同步'}</span>
          {record.lastSyncStatus && (
            <Tag color={record.lastSyncStatus === 'success' ? 'green' : 'red'} size="small">
              {record.lastSyncStatus === 'success' ? '成功' : '失败'}
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 240,
      render: (_: any, record: any) => (
        <Space>
          <Button type="text" size="small" icon={<IconLink />} onClick={() => Message.info('测试连接中...')}>
            测试
          </Button>
          <Button type="text" size="small" icon={<IconSync />} onClick={() => Message.success('同步已触发')}>
            同步
          </Button>
          <Button type="text" size="small" icon={<IconEdit />}>编辑</Button>
          <Popconfirm title="确认删除？" onOk={() => Message.success('删除成功')}>
            <Button type="text" size="small" status="danger" icon={<IconDelete />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const mockData = [
    { id: 1, name: '监管云主接口', endpoint: 'https://regulatory-cloud.example.com/api/v1', syncInterval: 30, isActive: true, lastSyncAt: '2026-05-20T14:00:00', lastSyncStatus: 'success' },
    { id: 2, name: '监管云测试环境', endpoint: 'https://test.regulatory-cloud.example.com/api/v1', syncInterval: 60, isActive: false, lastSyncAt: '2026-05-18T10:00:00', lastSyncStatus: 'failed' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>监管云配置</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => setModalVisible(true)}>
          新增配置
        </Button>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <Descriptions
          title="集成说明"
          column={1}
          data={[
            { label: '功能', value: '对接监管云平台，实现工单数据双向同步' },
            { label: '同步内容', value: '工单状态、处理进度、统计数据上报' },
            { label: '协议', value: 'HTTPS REST API，支持 OAuth2 认证' },
          ]}
        />
      </Card>

      <Card title="配置列表">
        <Table columns={columns} data={mockData} rowKey="id" pagination={false} />
      </Card>

      <Modal
        title="新增集成配置"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => { Message.success('创建成功'); setModalVisible(false); }}
        style={{ width: 560 }}
      >
        <Form form={form} layout="vertical">
          <Form.Item field="name" label="配置名称" rules={[{ required: true }]}>
            <Input placeholder="请输入配置名称" />
          </Form.Item>
          <Form.Item field="endpoint" label="接入端点" rules={[{ required: true }]}>
            <Input placeholder="https://..." />
          </Form.Item>
          <Form.Item field="apiKey" label="API Key" rules={[{ required: true }]}>
            <Input.Password placeholder="请输入 API Key" />
          </Form.Item>
          <Form.Item field="syncInterval" label="同步间隔（分钟）" rules={[{ required: true }]}>
            <InputNumber placeholder="同步间隔" min={5} max={1440} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item field="isActive" label="是否启用" triggerPropName="checked">
            <Switch defaultChecked />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminIntegration;
