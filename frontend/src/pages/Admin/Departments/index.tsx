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
  Select,
  Message,
  Popconfirm,
} from '@arco-design/web-react';
import { IconPlus, IconEdit, IconDelete } from '@arco-design/web-react/icon';

const AdminDepartments: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '部门名称', dataIndex: 'name', key: 'name' },
    { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true },
    { title: '负责人', dataIndex: 'leaderName', key: 'leaderName', width: 100 },
    { title: '成员数', dataIndex: 'memberCount', key: 'memberCount', width: 80 },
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
    { id: 1, name: '感知算法组', description: '负责传感器数据融合与感知算法开发', leaderName: '周部长', memberCount: 12 },
    { id: 2, name: '规划决策组', description: '负责自动驾驶路径规划与决策系统', leaderName: '吴部长', memberCount: 9 },
    { id: 3, name: '数据平台组', description: '负责数据采集、存储、回放平台建设', leaderName: '郑部长', memberCount: 8 },
    { id: 4, name: '地图引擎组', description: '负责高精地图引擎开发与维护', leaderName: '冯部长', memberCount: 6 },
    { id: 5, name: '基础架构组', description: '负责基础服务框架与 DevOps', leaderName: '陈部长', memberCount: 10 },
    { id: 6, name: '车端系统组', description: '负责车端软件系统集成与 OTA', leaderName: '杨部长', memberCount: 7 },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>部门管理</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => setModalVisible(true)}>
          新增部门
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={mockData} rowKey="id" pagination={false} />
      </Card>

      <Modal
        title="新增部门"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => { Message.success('创建成功'); setModalVisible(false); }}
      >
        <Form form={form} layout="vertical">
          <Form.Item field="name" label="部门名称" rules={[{ required: true }]}>
            <Input placeholder="请输入部门名称" />
          </Form.Item>
          <Form.Item field="description" label="描述">
            <Input.TextArea placeholder="部门描述" />
          </Form.Item>
          <Form.Item field="leaderId" label="负责人" rules={[{ required: true }]}>
            <Select placeholder="选择负责人">
              <Select.Option value={3}>王五</Select.Option>
              <Select.Option value={5}>管理员</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminDepartments;
