import React, { useState } from 'react';
import {
  Card,
  Typography,
  Table,
  Button,
  Space,
  Input,
  Select,
  Modal,
  Form,
  Tag,
  Message,
  Popconfirm,
} from '@arco-design/web-react';
import { IconPlus, IconSearch, IconEdit, IconDelete } from '@arco-design/web-react/icon';
import { USER_ROLE_LABELS } from '@/utils/constants';

const AdminUsers: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username', key: 'username', width: 120 },
    { title: '姓名', dataIndex: 'realName', key: 'realName', width: 100 },
    { title: '邮箱', dataIndex: 'email', key: 'email', width: 200 },
    { title: '角色', dataIndex: 'role', key: 'role', width: 120, render: (role: string) => <Tag>{USER_ROLE_LABELS[role] || role}</Tag> },
    { title: '部门', dataIndex: 'departmentName', key: 'departmentName', width: 120 },
    {
      title: '状态',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 80,
      render: (active: boolean) => <Tag color={active ? 'green' : 'gray'}>{active ? '启用' : '禁用'}</Tag>,
    },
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
    { id: 1, username: 'zhangsan', realName: '张三', email: 'zhangsan@company.com', role: 'engineer', departmentName: '感知算法组', isActive: true },
    { id: 2, username: 'lisi', realName: '李四', email: 'lisi@company.com', role: 'engineer', departmentName: '感知算法组', isActive: true },
    { id: 3, username: 'wangwu', realName: '王五', email: 'wangwu@company.com', role: 'dept_leader', departmentName: '基础架构组', isActive: true },
    { id: 4, username: 'zhaoliu', realName: '赵六', email: 'zhaoliu@company.com', role: 'engineer', departmentName: '规划决策组', isActive: true },
    { id: 5, username: 'admin', realName: '管理员', email: 'admin@company.com', role: 'admin', departmentName: '-', isActive: true },
    { id: 6, username: 'qauser', realName: '质量分析', email: 'qa@company.com', role: 'qa_analyst', departmentName: '-', isActive: true },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>用户管理</Typography.Title>
        <Button type="primary" icon={<IconPlus />} onClick={() => setModalVisible(true)}>
          新增用户
        </Button>
      </div>
      <Card>
        <Space style={{ marginBottom: 16 }} size={12}>
          <Input prefix={<IconSearch />} placeholder="搜索用户..." style={{ width: 250 }} allowClear />
          <Select placeholder="角色" style={{ width: 140 }} allowClear>
            {Object.entries(USER_ROLE_LABELS).map(([key, label]) => (
              <Select.Option key={key} value={key}>{label}</Select.Option>
            ))}
          </Select>
          <Select placeholder="部门" style={{ width: 150 }} allowClear>
            <Select.Option value={1}>感知算法组</Select.Option>
            <Select.Option value={2}>规划决策组</Select.Option>
            <Select.Option value={3}>基础架构组</Select.Option>
          </Select>
        </Space>
        <Table columns={columns} data={mockData} rowKey="id" pagination={{ pageSize: 10, showTotal: true }} />
      </Card>

      <Modal
        title="新增用户"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => { Message.success('创建成功'); setModalVisible(false); }}
      >
        <Form form={form} layout="vertical">
          <Form.Item field="username" label="用户名" rules={[{ required: true }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item field="realName" label="姓名" rules={[{ required: true }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item field="email" label="邮箱" rules={[{ required: true }]}>
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item field="role" label="角色" rules={[{ required: true }]}>
            <Select placeholder="选择角色">
              {Object.entries(USER_ROLE_LABELS).map(([key, label]) => (
                <Select.Option key={key} value={key}>{label}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item field="departmentId" label="部门">
            <Select placeholder="选择部门" allowClear>
              <Select.Option value={1}>感知算法组</Select.Option>
              <Select.Option value={2}>规划决策组</Select.Option>
              <Select.Option value={3}>基础架构组</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item field="password" label="初始密码" rules={[{ required: true }]}>
            <Input.Password placeholder="请输入初始密码" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminUsers;
