import React, { useState } from 'react';
import { Comment, Input, Button, Avatar, Divider } from '@arco-design/web-react';
import { IconUser } from '@arco-design/web-react/icon';
import { formatRelativeTime } from '@/utils/format';

const { TextArea } = Input;

export interface CommentItem {
  id: number;
  content: string;
  author: string;
  authorAvatar?: string;
  createdAt: string;
}

interface CommentBoxProps {
  comments: CommentItem[];
  onSubmit: (content: string) => void;
  loading?: boolean;
}

const CommentBox: React.FC<CommentBoxProps> = ({ comments, onSubmit, loading }) => {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (!value.trim()) return;
    onSubmit(value.trim());
    setValue('');
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <TextArea
          placeholder="添加评论..."
          value={value}
          onChange={setValue}
          autoSize={{ minRows: 3, maxRows: 6 }}
          style={{ marginBottom: 8 }}
        />
        <div style={{ textAlign: 'right' }}>
          <Button type="primary" onClick={handleSubmit} loading={loading} disabled={!value.trim()}>
            提交评论
          </Button>
        </div>
      </div>
      <Divider />
      <div>
        {comments.length === 0 ? (
          <div style={{ color: '#86909c', padding: 16, textAlign: 'center' }}>暂无评论</div>
        ) : (
          comments.map((item) => (
            <Comment
              key={item.id}
              author={item.author}
              avatar={
                item.authorAvatar ? (
                  <Avatar size={32}>
                    <img src={item.authorAvatar} alt={item.author} />
                  </Avatar>
                ) : (
                  <Avatar size={32} style={{ backgroundColor: '#165DFF' }}>
                    <IconUser />
                  </Avatar>
                )
              }
              content={<p>{item.content}</p>}
              datetime={formatRelativeTime(item.createdAt)}
              style={{ marginBottom: 8 }}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentBox;
