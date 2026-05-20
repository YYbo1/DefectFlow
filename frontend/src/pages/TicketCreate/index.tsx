import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Form,
  Input,
  Select,
  Button,
  Upload,
  Space,
  Typography,
  Message,
  Grid,
  Divider,
} from '@arco-design/web-react';
import { IconLeft, IconUpload } from '@arco-design/web-react/icon';
import RecurrenceAlert from '@/components/RecurrenceAlert';
import {
  PRIORITY_LABELS,
  TICKET_TYPE_LABELS,
  TICKET_SOURCE_LABELS,
} from '@/utils/constants';

const { Row, Col } = Grid;
const { TextArea } = Input;

const TicketCreate: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [recurrenceResult, setRecurrenceResult] = useState<any[]>([]);
  const [checkingRecurrence, setCheckingRecurrence] = useState(false);

  // 模拟部门列表
  const departments = [
    { id: 1, name: '感知算法组' },
    { id: 2, name: '规划决策组' },
    { id: 3, name: '数据平台组' },
    { id: 4, name: '地图引擎组' },
    { id: 5, name: '基础架构组' },
    { id: 6, name: '车端系统组' },
  ];

  // 模拟用户列表
  const users = [
    { id: 1, name: '张三', departmentId: 1 },
    { id: 2, name: '李四', departmentId: 1 },
    { id: 3, name: '王五', departmentId: 2 },
    { id: 4, name: '赵六', departmentId: 3 },
  ];

  // 模拟版本列表
  const versions = [
    { id: 1, name: 'v2.3.0' },
    { id: 2, name: 'v2.4.0' },
    { id: 3, name: 'v2.5.0' },
    { id: 4, name: 'v2.6.0 (规划中)' },
  ];

  // 模拟复发检测
  const handleCheckRecurrence = () => {
    const title = form.getFieldValue('title');
    const description = form.getFieldValue('description');
    if (!title && !description) {
      Message.warning('请先填写标题或描述');
      return;
    }
    setCheckingRecurrence(true);
    // 模拟异步检测
    setTimeout(() => {
      setRecurrenceResult([
        { id: 856, title: '高速场景GPS定位不准', similarity: 0.85 },
        { id: 743, title: '隧道出口定位漂移问题', similarity: 0.72 },
      ]);
      setCheckingRecurrence(false);
    }, 1000);
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      // 模拟提交
      await new Promise((resolve) => setTimeout(resolve, 1000));
      Message.success('工单创建成功');
      navigate('/tickets');
    } catch (error) {
      Message.error('创建失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Space>
          <Button icon={<IconLeft />} onClick={() => navigate(-1)} />
          <Typography.Title heading={5} style={{ margin: 0 }}>创建工单</Typography.Title>
        </Space>
      </div>

      {/* 复发检测警告 */}
      <RecurrenceAlert
        relatedTickets={recurrenceResult}
        onDismiss={() => setRecurrenceResult([])}
      />

      <Card>
        <Form
          form={form}
          layout="vertical"
          onSubmit={handleSubmit}
          autoComplete="off"
          style={{ maxWidth: 900 }}
        >
          <Typography.Title heading={6}>基本信息</Typography.Title>

          <Form.Item
            field="title"
            label="工单标题"
            rules={[{ required: true, message: '请输入工单标题' }]}
          >
            <Input placeholder="简要描述问题" maxLength={200} showWordLimit />
          </Form.Item>

          <Form.Item
            field="description"
            label="问题描述"
            rules={[{ required: true, message: '请输入问题描述' }]}
          >
            <TextArea
              placeholder="详细描述问题的现象、复现步骤、影响范围等"
              autoSize={{ minRows: 6, maxRows: 12 }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="outline"
              loading={checkingRecurrence}
              onClick={handleCheckRecurrence}
            >
              复发检测
            </Button>
            <Typography.Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
              检测是否存在类似历史工单
            </Typography.Text>
          </Form.Item>

          <Divider />
          <Typography.Title heading={6}>分类与分配</Typography.Title>

          <Row gutter={24}>
            <Col span={8}>
              <Form.Item
                field="priority"
                label="优先级"
                rules={[{ required: true, message: '请选择优先级' }]}
              >
                <Select placeholder="选择优先级">
                  {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
                    <Select.Option key={key} value={key}>{label}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                field="type"
                label="工单类型"
                rules={[{ required: true, message: '请选择工单类型' }]}
              >
                <Select placeholder="选择类型">
                  {Object.entries(TICKET_TYPE_LABELS).map(([key, label]) => (
                    <Select.Option key={key} value={key}>{label}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                field="source"
                label="工单来源"
                rules={[{ required: true, message: '请选择来源' }]}
              >
                <Select placeholder="选择来源">
                  {Object.entries(TICKET_SOURCE_LABELS).map(([key, label]) => (
                    <Select.Option key={key} value={key}>{label}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={8}>
              <Form.Item
                field="departmentId"
                label="所属部门"
                rules={[{ required: true, message: '请选择部门' }]}
              >
                <Select placeholder="选择部门">
                  {departments.map((dept) => (
                    <Select.Option key={dept.id} value={dept.id}>{dept.name}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item field="assigneeId" label="负责人">
                <Select placeholder="选择负责人" allowClear>
                  {users.map((user) => (
                    <Select.Option key={user.id} value={user.id}>{user.name}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item field="versionId" label="关联版本">
                <Select placeholder="选择版本" allowClear>
                  {versions.map((ver) => (
                    <Select.Option key={ver.id} value={ver.id}>{ver.name}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Divider />
          <Typography.Title heading={6}>附件</Typography.Title>

          <Form.Item field="bagFiles" label="Bag 包文件">
            <Upload
              drag
              multiple
              accept=".bag,.rosbag"
              tip="支持 .bag 格式文件，单文件最大 10GB"
              action="/api/upload"
            />
          </Form.Item>

          <Divider />

          <Form.Item>
            <Space size={16}>
              <Button type="primary" htmlType="submit" loading={loading} size="large">
                提交工单
              </Button>
              <Button size="large" onClick={() => navigate(-1)}>
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default TicketCreate;
