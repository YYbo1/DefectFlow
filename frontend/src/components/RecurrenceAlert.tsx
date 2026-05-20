import React from 'react';
import { Alert, Link } from '@arco-design/web-react';
import { IconExclamationCircle } from '@arco-design/web-react/icon';

interface RecurrenceAlertProps {
  relatedTickets: {
    id: number;
    title: string;
    similarity: number;
  }[];
  onDismiss?: () => void;
}

const RecurrenceAlert: React.FC<RecurrenceAlertProps> = ({ relatedTickets, onDismiss }) => {
  if (!relatedTickets || relatedTickets.length === 0) return null;

  return (
    <Alert
      type="warning"
      icon={<IconExclamationCircle />}
      closable
      onClose={onDismiss}
      title="复发检测预警"
      content={
        <div>
          <p style={{ marginBottom: 8 }}>系统检测到以下工单与当前描述高度相似，可能为复发问题：</p>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {relatedTickets.map((ticket) => (
              <li key={ticket.id} style={{ marginBottom: 4 }}>
                <Link href={`/tickets/${ticket.id}`} target="_blank">
                  #{ticket.id} {ticket.title}
                </Link>
                <span style={{ color: '#86909c', marginLeft: 8 }}>
                  相似度: {(ticket.similarity * 100).toFixed(0)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      }
      style={{ marginBottom: 16 }}
    />
  );
};

export default RecurrenceAlert;
