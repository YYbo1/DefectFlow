import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Layout,
  Menu,
  Avatar,
  Dropdown,
  Badge,
  Space,
  Typography,
} from '@arco-design/web-react';
import {
  IconApps,
  IconList,
  IconDashboard,
  IconBug,
  IconTag,
  IconBarChart,
  IconClockCircle,
  IconNotification,
  IconSettings,
  IconUser,
  IconPoweroff,
  IconMenu,
  IconFile,
} from '@arco-design/web-react/icon';
import { useAuthStore } from '@/stores/useAuthStore';
import { useNotificationStore } from '@/stores/useNotificationStore';
import { usePermission } from '@/hooks/usePermission';

const { Sider, Header, Content } = Layout;
const MenuItem = Menu.Item;
const SubMenu = Menu.SubMenu;

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { unreadCount } = useNotificationStore();
  const { isAdmin, canViewKanban, canViewQuality, canViewSLA } = usePermission();
  const [collapsed, setCollapsed] = useState(false);

  const handleMenuClick = (key: string) => {
    navigate(key);
  };

  const dropdownMenu = (
    <Menu onClickMenuItem={(key) => {
      if (key === 'logout') {
        logout();
        navigate('/login');
      }
    }}>
      <MenuItem key="profile">
        <IconUser style={{ marginRight: 8 }} />
        个人信息
      </MenuItem>
      <MenuItem key="logout">
        <IconPoweroff style={{ marginRight: 8 }} />
        退出登录
      </MenuItem>
    </Menu>
  );

  return (
    <Layout style={{ height: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{ height: '100vh' }}
        width={220}
      >
        <div style={{
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 16px',
          borderBottom: '1px solid var(--color-border)',
        }}>
          <Typography.Title heading={6} style={{ margin: 0, whiteSpace: 'nowrap' }}>
            {collapsed ? '工单' : '工单管理平台'}
          </Typography.Title>
        </div>
        <Menu
          selectedKeys={[location.pathname]}
          onClickMenuItem={handleMenuClick}
          style={{ width: '100%' }}
          autoOpen
        >
          <MenuItem key="/my-tickets">
            <IconFile />
            我的工单
          </MenuItem>
          <MenuItem key="/tickets">
            <IconList />
            工单列表
          </MenuItem>
          <MenuItem key="/department">
            <IconApps />
            部门看板
          </MenuItem>
          {canViewKanban && (
            <MenuItem key="/kanban">
              <IconDashboard />
              全局看板
            </MenuItem>
          )}
          <MenuItem key="/defects">
            <IconBug />
            遗留缺陷
          </MenuItem>
          <MenuItem key="/versions">
            <IconTag />
            版本视图
          </MenuItem>
          {canViewQuality && (
            <MenuItem key="/quality">
              <IconBarChart />
              质量看板
            </MenuItem>
          )}
          {canViewSLA && (
            <MenuItem key="/sla">
              <IconClockCircle />
              SLA 达标
            </MenuItem>
          )}
          <MenuItem key="/notifications">
            <IconNotification />
            通知中心
          </MenuItem>
          {isAdmin && (
            <SubMenu
              key="admin"
              title={<span><IconSettings /> 管理后台</span>}
            >
              <MenuItem key="/admin/users">用户管理</MenuItem>
              <MenuItem key="/admin/departments">部门管理</MenuItem>
              <MenuItem key="/admin/sla">SLA 配置</MenuItem>
              <MenuItem key="/admin/versions">版本管理</MenuItem>
              <MenuItem key="/admin/alerts">预警配置</MenuItem>
              <MenuItem key="/admin/integration">监管云配置</MenuItem>
            </SubMenu>
          )}
        </Menu>
      </Sider>
      <Layout>
        <Header style={{
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          borderBottom: '1px solid var(--color-border)',
          background: '#fff',
        }}>
          <div>
            <IconMenu
              style={{ fontSize: 18, cursor: 'pointer' }}
              onClick={() => setCollapsed(!collapsed)}
            />
          </div>
          <Space size={16}>
            <Badge count={unreadCount} dot>
              <IconNotification
                style={{ fontSize: 18, cursor: 'pointer' }}
                onClick={() => navigate('/notifications')}
              />
            </Badge>
            <Dropdown droplist={dropdownMenu} position="br">
              <Space style={{ cursor: 'pointer' }}>
                <Avatar size={28} style={{ backgroundColor: '#165DFF' }}>
                  {user?.realName?.[0] || 'U'}
                </Avatar>
                <span>{user?.realName || '未登录'}</span>
              </Space>
            </Dropdown>
          </Space>
        </Header>
        <Content style={{ padding: 0, overflow: 'auto', background: '#f5f6f7' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
