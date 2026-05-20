import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Typography, Tag, Space, Avatar, Select } from '@arco-design/web-react';
import PriorityTag from '@/components/PriorityTag';
import { TICKET_STATUS_LABELS } from '@/utils/constants';

interface KanbanTicket {
  id: number;
  title: string;
  priority: string;
  assigneeName: string;
  departmentName: string;
}

const Kanban: React.FC = () => {
  const navigate = useNavigate();

  const kanbanData: Record<string, KanbanTicket[]> = {
    pending: [
      { id: 1002, title: '传感器数据异常中断', priority: 'P0', assigneeName: '', departmentName: '数据平台组' },
      { id: 1010, title: '新增数据回放功能', priority: 'P3', assigneeName: '', departmentName: '基础架构组' },
    ],
    assigned: [
      { id: 1003, title: '地图渲染性能优化', priority: 'P2', assigneeName: '李四', departmentName: '地图引擎组' },
      { id: 1006, title: '新增OTA升级接口', priority: 'P2', assigneeName: '孙七', departmentName: '车端系统组' },
    ],
    in_progress: [
      { id: 1001, title: '车辆定位偏移问题', priority: 'P1', assigneeName: '张三', departmentName: '感知算法组' },
      { id: 1005, title: '客户反馈路径规划异常', priority: 'P1', assigneeName: '赵六', departmentName: '规划决策组' },
      { id: 1008, title: 'V2X通信协议升级', priority: 'P2', assigneeName: '钱八', departmentName: '车端系统组' },
    ],
    resolved: [
      { id: 1004, title: '日志采集模块内存泄漏', priority: 'P1', assigneeName: '王五', departmentName: '基础架构组' },
      { id: 1007, title: '仿真平台场景加载卡顿', priority: 'P2', assigneeName: '周九', departmentName: '数据平台组' },
    ],
  };

  const statusOrder = ['pending', 'assigned', 'in_progress', 'resolved'];

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>全局看板</Typography.Title>
        <Space>
          <Select placeholder="筛选部门" style={{ width: 160 }} allowClear>
            <Select.Option value={1}>感知算法组</Select.Option>
            <Select.Option value={2}>规划决策组</Select.Option>
            <Select.Option value={3}>数据平台组</Select.Option>
          </Select>
          <Select placeholder="筛选优先级" style={{ width: 130 }} allowClear>
            <Select.Option value="P0">P0</Select.Option>
            <Select.Option value="P1">P1</Select.Option>
            <Select.Option value="P2">P2</Select.Option>
            <Select.Option value="P3">P3</Select.Option>
          </Select>
        </Space>
      </div>

      <div className="kanban-container">
        {statusOrder.map((status) => (
          <div className="kanban-column" key={status}>
            <div className="kanban-column-header">
              <span>{TICKET_STATUS_LABELS[status]}</span>
              <Tag size="small" color="arcoblue">{kanbanData[status]?.length || 0}</Tag>
            </div>
            {kanbanData[status]?.map((ticket) => (
              <div
                className="kanban-card"
                key={ticket.id}
                onClick={() => navigate(`/tickets/${ticket.id}`)}
              >
                <div style={{ marginBottom: 8, fontWeight: 500, fontSize: 13 }}>
                  #{ticket.id} {ticket.title}
                </div>
                <Space size={8}>
                  <PriorityTag priority={ticket.priority} />
                  <Tag size="small">{ticket.departmentName}</Tag>
                </Space>
                {ticket.assigneeName && (
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Avatar size={20} style={{ backgroundColor: '#165DFF', fontSize: 10 }}>
                      {ticket.assigneeName[0]}
                    </Avatar>
                    <span style={{ fontSize: 12, color: '#86909c' }}>{ticket.assigneeName}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kanban;
