import React from 'react';
import { Tag } from '@arco-design/web-react';
import { TICKET_STATUS_LABELS, TICKET_STATUS_COLORS } from '@/utils/constants';

interface TicketStatusTagProps {
  status: string;
}

const TicketStatusTag: React.FC<TicketStatusTagProps> = ({ status }) => {
  return (
    <Tag color={TICKET_STATUS_COLORS[status] || 'gray'}>
      {TICKET_STATUS_LABELS[status] || status}
    </Tag>
  );
};

export default TicketStatusTag;
