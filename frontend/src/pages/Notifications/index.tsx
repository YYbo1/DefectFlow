import React, { useState } from 'react';
import {
  Card,
  Typography,
  List,
  Tag,
  Button,
  Space,
  Tabs,
  Badge,
  Empty,
} from '@arco-design/web-react';
import {
  IconCheck,
  IconNotification,
  IconExclamationCircle,
  IconClockCircle,
} from '@arco-design/web-react/icon';
import { formatRelativeTime } from '@/utils/format';

const TabPane = Tabs.TabPane;

interface NotificationItem {
  id: number;
  title: string;
  content: string;
  type: string;
  isRead: boolean;
  relatedTicketId?: number;
  createdAt: string;
}

const Notifications: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');

  const notifications: NotificationItem[] = [
    { id: 1, title: '工单状态变更', content: '工单 #1001 "车辆定位偏移问题" 状态已变更为处理中', type: 'status', isRead: false, relatedTicketId: 1001, createdAt: '2026-05-20T14:30:00' },
    { id: 2, title: 'SLA 即将超时', content: '工单 #1002 "传感器数据异常中断" SLA 将在 1 小时后超时', type: 'sla', isRead: false, relatedTicketId: 1002, createdAt: '2026-05-20T11:00:00' },
    { id: 3, title: '新评论', content: '王部长在工单 #1001 中添加了评论', type: 'comment', isRead: false, relatedTicketId: 1001, createdAt: '2026-05-20T09:30:00' },
    { id: 4, title: '工单已分配', content: '工单 #1003 "地图渲染性能优化" 已分配给您', type: 'assign', isRead: true, relatedTicketId: 1003, createdAt: '2026-05-19T15:00:00' },
    { id: 5, title: '劣化预警', content: '感知算法组复发率超过阈值（当前 15.2%，阈值 10%）', type: 'alert', isRead: true, createdAt: '2026-05-19T10:00:00' },
    { id: 6, title: '版本发布提醒', content: 'v2.4.0 版本计划于 2026-05-25 发布，还有 3 个未解决工单', type: 'version', isRead: true, createdAt: '2026-05-18T16:00:00' },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'sla': return <IconClockCircle style={{ color: '#F53F3F' }} />;
      case 'alert': return <IconExclamationCircle style={{ color: '#FF7D00' }} />;
      default: return <IconNotification style={{ color: '#165DFF' }} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sla': return 'red';
      case 'alert': return 'orange';
      case 'status': return 'blue';
      case 'assign': return 'green';
      case 'comment': return 'cyan';
      case 'version': return 'purple';
      default: return 'gray';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'sla': return 'SLA';
      case 'alert': return '预警';
      case 'status': return '状态变更';
      case 'assign': return '分配';
      case 'comment': return '评论';
      case 'version': return '版本';
      default: return '通知';
    }
  };

  const filteredNotifications = activeTab === 'unread'
    ? notifications.filter((n) => !n.isRead)
    : notifications;

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>通知中心</Typography.Title>
        <Button icon={<IconCheck />}>全部标为已读</Button>
      </div>

      <Card>
        <Tabs activeTab={activeTab} onChange={setActiveTab}>
          <TabPane key="all" title={`全部 (${notifications.length})`} />
          <TabPane key="unread" title={<Badge count={notifications.filter(n => !n.isRead).length} dotStyle={{ fontSize: 10 }}>未读</Badge>} />
        </Tabs>

        <List
          dataSource={filteredNotifications}
          render={(item: NotificationItem) => (
            <List.Item
              key={item.id}
              style={{
                padding: '16px',
                background: item.isRead ? 'transparent' : '#f0f5ff',
                borderRadius: 4,
                marginBottom: 4,
                cursor: 'pointer',
              }}
              extra={
                <span style={{ color: '#86909c', fontSize: 12 }}>
                  {formatRelativeTime(item.createdAt)}
                </span>
              }
            >
              <List.Item.Meta
                avatar={getTypeIcon(item.type)}
                title={
                  <Space>
                    {!item.isRead && <Badge status="processing" />}
                    <span>{item.title}</span>
                    <Tag size="small" color={getTypeColor(item.type)}>{getTypeLabel(item.type)}</Tag>
                  </Space>
                }
                description={item.content}
              />
            </List.Item>
          )}
          noDataElement={<Empty description="暂无通知" />}
        />
      </Card>
    </div>
  );
};

export default Notifications;
