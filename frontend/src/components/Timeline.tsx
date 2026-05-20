import React from 'react';
import { Timeline as ArcoTimeline, Tag } from '@arco-design/web-react';
import { TICKET_STATUS_LABELS, TICKET_STATUS_COLORS } from '@/utils/constants';
import { formatDateTime } from '@/utils/format';

const TimelineItem = ArcoTimeline.Item;

export interface TimelineEvent {
  id: number;
  type: string;
  content: string;
  operator: string;
  oldStatus?: string;
  newStatus?: string;
  createdAt: string;
}

interface TicketTimelineProps {
  events: TimelineEvent[];
}

const getTimelineLabel = (event: TimelineEvent): React.ReactNode => {
  switch (event.type) {
    case 'status_change':
      return (
        <span>
          <strong>{event.operator}</strong> 将状态从{' '}
          <Tag size="small" color={TICKET_STATUS_COLORS[event.oldStatus || '']}>
            {TICKET_STATUS_LABELS[event.oldStatus || ''] || event.oldStatus}
          </Tag>
          {' '}变更为{' '}
          <Tag size="small" color={TICKET_STATUS_COLORS[event.newStatus || '']}>
            {TICKET_STATUS_LABELS[event.newStatus || ''] || event.newStatus}
          </Tag>
        </span>
      );
    case 'assign':
      return (
        <span>
          <strong>{event.operator}</strong> {event.content}
        </span>
      );
    case 'comment':
      return (
        <span>
          <strong>{event.operator}</strong> 添加了备注
        </span>
      );
    case 'create':
      return (
        <span>
          <strong>{event.operator}</strong> 创建了工单
        </span>
      );
    default:
      return (
        <span>
          <strong>{event.operator}</strong> {event.content}
        </span>
      );
  }
};

const TicketTimeline: React.FC<TicketTimelineProps> = ({ events }) => {
  if (!events || events.length === 0) {
    return <div style={{ color: '#86909c', padding: 16 }}>暂无操作记录</div>;
  }

  return (
    <ArcoTimeline mode="left" style={{ marginTop: 8 }}>
      {events.map((event) => (
        <TimelineItem key={event.id} label={formatDateTime(event.createdAt)}>
          {getTimelineLabel(event)}
          {event.type === 'comment' && event.content && (
            <div style={{ marginTop: 4, color: '#4e5969', fontSize: 13, background: '#f7f8fa', padding: '8px 12px', borderRadius: 4 }}>
              {event.content}
            </div>
          )}
        </TimelineItem>
      ))}
    </ArcoTimeline>
  );
};

export default TicketTimeline;
