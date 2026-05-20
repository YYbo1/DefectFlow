import React from 'react';
import { Tag } from '@arco-design/web-react';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/utils/constants';

interface PriorityTagProps {
  priority: string;
}

const PriorityTag: React.FC<PriorityTagProps> = ({ priority }) => {
  return (
    <Tag color={PRIORITY_COLORS[priority] || 'gray'}>
      {PRIORITY_LABELS[priority] || priority}
    </Tag>
  );
};

export default PriorityTag;
