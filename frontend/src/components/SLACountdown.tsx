import React, { useState, useEffect } from 'react';
import { Tag, Tooltip } from '@arco-design/web-react';
import dayjs from 'dayjs';

interface SLACountdownProps {
  deadline: string;
}

const SLACountdown: React.FC<SLACountdownProps> = ({ deadline }) => {
  const [remaining, setRemaining] = useState('');
  const [isOverdue, setIsOverdue] = useState(false);
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = dayjs();
      const target = dayjs(deadline);
      const diffMinutes = target.diff(now, 'minute');

      if (diffMinutes <= 0) {
        setIsOverdue(true);
        const overdue = Math.abs(diffMinutes);
        if (overdue < 60) {
          setRemaining(`超时 ${overdue}分钟`);
        } else {
          setRemaining(`超时 ${Math.floor(overdue / 60)}小时${overdue % 60}分钟`);
        }
      } else {
        setIsOverdue(false);
        setIsUrgent(diffMinutes <= 60);
        if (diffMinutes < 60) {
          setRemaining(`剩余 ${diffMinutes}分钟`);
        } else if (diffMinutes < 1440) {
          setRemaining(`剩余 ${Math.floor(diffMinutes / 60)}小时${diffMinutes % 60}分钟`);
        } else {
          const days = Math.floor(diffMinutes / 1440);
          const hours = Math.floor((diffMinutes % 1440) / 60);
          setRemaining(`剩余 ${days}天${hours}小时`);
        }
      }
    };

    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, [deadline]);

  const color = isOverdue ? 'red' : isUrgent ? 'orangered' : 'green';

  return (
    <Tooltip content={`SLA 截止时间：${dayjs(deadline).format('YYYY-MM-DD HH:mm:ss')}`}>
      <Tag color={color} size="small">
        {remaining}
      </Tag>
    </Tooltip>
  );
};

export default SLACountdown;
