import React from 'react';
import { Table, Button, Tag } from '@arco-design/web-react';
import { IconDownload } from '@arco-design/web-react/icon';

interface BagFile {
  id: number;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  downloadUrl: string;
}

interface BagFileListProps {
  files: BagFile[];
  loading?: boolean;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

const BagFileList: React.FC<BagFileListProps> = ({ files, loading }) => {
  const columns = [
    {
      title: '文件名',
      dataIndex: 'fileName',
      key: 'fileName',
    },
    {
      title: '文件大小',
      dataIndex: 'fileSize',
      key: 'fileSize',
      render: (size: number) => formatFileSize(size),
    },
    {
      title: '上传时间',
      dataIndex: 'uploadedAt',
      key: 'uploadedAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: BagFile) => (
        <Button
          type="text"
          icon={<IconDownload />}
          size="small"
          onClick={() => window.open(record.downloadUrl)}
        >
          下载
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontWeight: 500 }}>Bag 包文件</span>
        <Tag color="arcoblue" size="small">{files.length} 个文件</Tag>
      </div>
      <Table
        columns={columns}
        data={files}
        rowKey="id"
        loading={loading}
        pagination={false}
        size="small"
        noDataElement={<div style={{ padding: 16, color: '#86909c' }}>暂无文件</div>}
      />
    </div>
  );
};

export default BagFileList;
