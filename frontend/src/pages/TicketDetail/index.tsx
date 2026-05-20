import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Descriptions,
  Button,
  Space,
  Typography,
  Tag,
  Tabs,
  Grid,
  Divider,
  Select,
  Modal,
  Message,
  Breadcrumb,
} from '@arco-design/web-react';
import { IconLeft, IconEdit, IconSwap } from '@arco-design/web-react/icon';
import TicketStatusTag from '@/components/TicketStatusTag';
import PriorityTag from '@/components/PriorityTag';
import SLACountdown from '@/components/SLACountdown';
import BagFileList from '@/components/BagFileList';
import TicketTimeline from '@/components/Timeline';
import CommentBox from '@/components/CommentBox';
import RecurrenceAlert from '@/components/RecurrenceAlert';
import { TICKET_TYPE_LABELS, TICKET_SOURCE_LABELS } from '@/utils/constants';
import { formatDateTime } from '@/utils/format';
import type { TimelineEvent } from '@/components/Timeline';
import type { CommentItem } from '@/components/CommentBox';

const { Row, Col } = Grid;
const TabPane = Tabs.TabPane;

const TicketDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  // 模拟工单数据
  const ticket = {
    id: Number(id) || 1001,
    title: '车辆定位偏移问题 - 高速场景下GPS漂移',
    description: '在高速公路场景下（时速 > 100km/h），车辆定位出现明显偏移，偏移量约 2-5 米。\n\n复现步骤：\n1. 车辆进入高速公路\n2. 速度超过 100km/h\n3. 观察定位数据与实际位置的偏差\n\n影响范围：影响自动驾驶路径规划的准确性，可能导致车道级定位失败。',
    status: 'in_progress',
    priority: 'P1',
    type: 'bug',
    source: 'internal',
    assigneeId: 1,
    assigneeName: '张三',
    creatorId: 2,
    creatorName: '李四',
    departmentId: 1,
    departmentName: '感知算法组',
    versionId: 3,
    versionName: 'v2.5.0',
    slaDeadline: '2026-05-22T18:00:00',
    isRecurrence: true,
    parentTicketId: 856,
    createdAt: '2026-05-19T10:30:00',
    updatedAt: '2026-05-20T14:20:00',
  };

  // 模拟关联工单（复发检测）
  const relatedTickets = ticket.isRecurrence ? [
    { id: 856, title: '高速场景GPS定位不准', similarity: 0.92 },
    { id: 743, title: '隧道出口定位漂移问题', similarity: 0.78 },
  ] : [];

  // 模拟 bag 包文件
  const bagFiles = [
    { id: 1, fileName: '2026-05-19_highway_gps_drift_001.bag', fileSize: 2147483648, uploadedAt: '2026-05-19 11:00:00', downloadUrl: '#' },
    { id: 2, fileName: '2026-05-19_highway_gps_drift_002.bag', fileSize: 1073741824, uploadedAt: '2026-05-19 11:05:00', downloadUrl: '#' },
    { id: 3, fileName: 'sensor_log_20260519.bag', fileSize: 536870912, uploadedAt: '2026-05-19 11:10:00', downloadUrl: '#' },
  ];

  // 模拟时间轴
  const timelineEvents: TimelineEvent[] = [
    { id: 1, type: 'create', content: '创建了工单', operator: '李四', createdAt: '2026-05-19T10:30:00' },
    { id: 2, type: 'assign', content: '将工单分配给张三', operator: '王部长', createdAt: '2026-05-19T10:45:00' },
    { id: 3, type: 'status_change', content: '', operator: '张三', oldStatus: 'assigned', newStatus: 'in_progress', createdAt: '2026-05-19T11:00:00' },
    { id: 4, type: 'comment', content: '已确认问题，正在分析 bag 包数据，初步判断是 GPS 信号融合算法在高速场景下的权重配置问题。', operator: '张三', createdAt: '2026-05-20T09:30:00' },
    { id: 5, type: 'comment', content: '建议同步检查 IMU 惯导数据是否正常，可能存在关联。', operator: '王部长', createdAt: '2026-05-20T14:20:00' },
  ];

  // 模拟评论
  const comments: CommentItem[] = [
    { id: 1, content: '已确认问题，正在分析 bag 包数据，初步判断是 GPS 信号融合算法在高速场景下的权重配置问题。', author: '张三', createdAt: '2026-05-20T09:30:00' },
    { id: 2, content: '建议同步检查 IMU 惯导数据是否正常，可能存在关联。', author: '王部长', createdAt: '2026-05-20T14:20:00' },
  ];

  const handleStatusChange = () => {
    Message.success('状态更新成功');
    setStatusModalVisible(false);
  };

  const handleAddComment = (content: string) => {
    Message.success('评论添加成功');
  };

  return (
    <div className="page-container">
      <Breadcrumb style={{ marginBottom: 16 }}>
        <Breadcrumb.Item>
          <a onClick={() => navigate('/tickets')}>工单列表</a>
        </Breadcrumb.Item>
        <Breadcrumb.Item>工单详情</Breadcrumb.Item>
      </Breadcrumb>

      {/* 复发检测警告 */}
      <RecurrenceAlert relatedTickets={relatedTickets} />

      {/* 工单头部信息 */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <Space size={12} align="center" style={{ marginBottom: 8 }}>
              <Typography.Title heading={5} style={{ margin: 0 }}>
                #{ticket.id} {ticket.title}
              </Typography.Title>
              {ticket.isRecurrence && <Tag color="red" size="small">复发</Tag>}
            </Space>
            <Space size={16}>
              <TicketStatusTag status={ticket.status} />
              <PriorityTag priority={ticket.priority} />
              <Tag>{TICKET_TYPE_LABELS[ticket.type]}</Tag>
              <Tag>{TICKET_SOURCE_LABELS[ticket.source]}</Tag>
              {ticket.slaDeadline && <SLACountdown deadline={ticket.slaDeadline} />}
            </Space>
          </div>
          <Space>
            <Button
              icon={<IconSwap />}
              onClick={() => setStatusModalVisible(true)}
            >
              变更状态
            </Button>
            <Button type="primary" icon={<IconEdit />}>
              编辑
            </Button>
          </Space>
        </div>
      </Card>

      <Row gutter={16}>
        {/* 左侧：详情 */}
        <Col span={16}>
          <Card style={{ marginBottom: 16 }}>
            <Tabs defaultActiveTab="detail">
              <TabPane key="detail" title="工单描述">
                <div style={{ whiteSpace: 'pre-wrap', padding: '16px 0', lineHeight: 1.8 }}>
                  {ticket.description}
                </div>
              </TabPane>
              <TabPane key="files" title={`Bag 包 (${bagFiles.length})`}>
                <div style={{ padding: '16px 0' }}>
                  <BagFileList files={bagFiles} />
                </div>
              </TabPane>
              <TabPane key="timeline" title="操作记录">
                <div style={{ padding: '16px 0' }}>
                  <TicketTimeline events={timelineEvents} />
                </div>
              </TabPane>
              <TabPane key="comments" title={`评论 (${comments.length})`}>
                <div style={{ padding: '16px 0' }}>
                  <CommentBox comments={comments} onSubmit={handleAddComment} />
                </div>
              </TabPane>
            </Tabs>
          </Card>
        </Col>

        {/* 右侧：信息面板 */}
        <Col span={8}>
          <Card title="工单信息" style={{ marginBottom: 16 }}>
            <Descriptions
              column={1}
              labelStyle={{ paddingRight: 16 }}
              data={[
                { label: '负责人', value: ticket.assigneeName },
                { label: '创建人', value: ticket.creatorName },
                { label: '所属部门', value: ticket.departmentName },
                { label: '关联版本', value: ticket.versionName || '-' },
                { label: '创建时间', value: formatDateTime(ticket.createdAt) },
                { label: '更新时间', value: formatDateTime(ticket.updatedAt) },
              ]}
            />
          </Card>
          {ticket.isRecurrence && (
            <Card title="复发信息" style={{ marginBottom: 16 }}>
              <Descriptions
                column={1}
                data={[
                  { label: '原始工单', value: <a onClick={() => navigate(`/tickets/${ticket.parentTicketId}`)}>#{ticket.parentTicketId}</a> },
                  { label: '复发状态', value: <Tag color="red">已确认复发</Tag> },
                ]}
              />
            </Card>
          )}
        </Col>
      </Row>

      {/* 状态变更弹窗 */}
      <Modal
        title="变更工单状态"
        visible={statusModalVisible}
        onOk={handleStatusChange}
        onCancel={() => setStatusModalVisible(false)}
      >
        <Select
          placeholder="选择目标状态"
          style={{ width: '100%' }}
          value={newStatus}
          onChange={setNewStatus}
        >
          <Select.Option value="assigned">已分配</Select.Option>
          <Select.Option value="in_progress">处理中</Select.Option>
          <Select.Option value="resolved">已解决</Select.Option>
          <Select.Option value="closed">已关闭</Select.Option>
          <Select.Option value="rejected">已驳回</Select.Option>
        </Select>
      </Modal>
    </div>
  );
};

export default TicketDetail;
