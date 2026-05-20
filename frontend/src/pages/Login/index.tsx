import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Message, Space, Link } from '@arco-design/web-react';
import { IconUser, IconLock } from '@arco-design/web-react/icon';
import { useAuth } from '@/hooks/useAuth';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const handleSubmit = async (values: { username: string; password: string }) => {
    setLoading(true);
    try {
      await login(values);
      Message.success('登录成功');
    } catch (error: any) {
      Message.error(error?.response?.data?.message || '登录失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <Card style={{ width: 420, borderRadius: 8 }} bordered={false}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Typography.Title heading={3} style={{ margin: 0 }}>
            工单管理平台
          </Typography.Title>
          <Typography.Text type="secondary">内部用户登录</Typography.Text>
        </div>
        <Form
          form={form}
          layout="vertical"
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <Form.Item field="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input
              prefix={<IconUser />}
              placeholder="用户名"
              size="large"
            />
          </Form.Item>
          <Form.Item field="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password
              prefix={<IconLock />}
              placeholder="密码"
              size="large"
            />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              long
              size="large"
              loading={loading}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
        <div style={{ textAlign: 'center' }}>
          <Space>
            <Typography.Text type="secondary">客户入口？</Typography.Text>
            <Link onClick={() => navigate('/customer/login')}>客户登录</Link>
          </Space>
        </div>
      </Card>
    </div>
  );
};

export default Login;
