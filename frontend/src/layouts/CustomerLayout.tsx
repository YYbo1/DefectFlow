import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Layout, Typography, Button, Space, Avatar } from '@arco-design/web-react';
import { IconPoweroff } from '@arco-design/web-react/icon';
import { useAuthStore } from '@/stores/useAuthStore';

const { Header, Content } = Layout;

const CustomerLayout: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/customer/login');
  };

  return (
    <Layout style={{ height: '100vh' }}>
      <Header style={{
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        borderBottom: '1px solid var(--color-border)',
        background: '#fff',
      }}>
        <Typography.Title heading={5} style={{ margin: 0 }}>
          工单服务平台
        </Typography.Title>
        <Space size={16}>
          <Avatar size={28} style={{ backgroundColor: '#165DFF' }}>
            {user?.realName?.[0] || 'C'}
          </Avatar>
          <span>{user?.realName || '客户'}</span>
          <Button
            type="text"
            icon={<IconPoweroff />}
            onClick={handleLogout}
          >
            退出
          </Button>
        </Space>
      </Header>
      <Content style={{ padding: 24, overflow: 'auto', background: '#f5f6f7' }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default CustomerLayout;
