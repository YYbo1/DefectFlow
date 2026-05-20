import React, { useEffect, useRef } from 'react';
import {
  Card,
  Typography,
  Grid,
  Statistic,
  Space,
  Select,
  DatePicker,
  Alert,
  Tag,
  Table,
  Divider,
} from '@arco-design/web-react';
import {
  IconArrowRise,
  IconArrowFall,
  IconExclamationCircle,
} from '@arco-design/web-react/icon';
import * as echarts from 'echarts';

const { Row, Col } = Grid;
const { RangePicker } = DatePicker;

const Quality: React.FC = () => {
  const trendChartRef = useRef<HTMLDivElement>(null);
  const pieChartRef = useRef<HTMLDivElement>(null);

  // 指标卡数据
  const metrics = [
    { title: '工单总量', value: 156, prefix: '', suffix: '件', trend: 12, up: true },
    { title: '平均解决时长', value: 4.2, prefix: '', suffix: '小时', trend: -8, up: false },
    { title: 'SLA 达标率', value: 93.5, prefix: '', suffix: '%', trend: 2.1, up: true },
    { title: '复发率', value: 8.3, prefix: '', suffix: '%', trend: 1.5, up: true },
    { title: '缺陷密度', value: 2.8, prefix: '', suffix: '/千行', trend: -0.3, up: false },
    { title: '客户满意度', value: 4.6, prefix: '', suffix: '/5', trend: 0.2, up: true },
  ];

  // 劣化预警
  const degradationAlerts = [
    { metric: '感知算法组复发率', current: 15.2, threshold: 10, trend: '上升' },
    { metric: 'P0工单平均响应时间', current: 45, threshold: 30, trend: '上升' },
  ];

  // 部门排名
  const departmentRanking = [
    { rank: 1, department: '基础架构组', score: 96, resolveRate: 98, avgTime: '2.1h' },
    { rank: 2, department: '地图引擎组', score: 94, resolveRate: 95, avgTime: '3.2h' },
    { rank: 3, department: '规划决策组', score: 91, resolveRate: 93, avgTime: '3.8h' },
    { rank: 4, department: '车端系统组', score: 89, resolveRate: 90, avgTime: '4.5h' },
    { rank: 5, department: '数据平台组', score: 87, resolveRate: 88, avgTime: '5.1h' },
    { rank: 6, department: '感知算法组', score: 82, resolveRate: 85, avgTime: '6.3h' },
  ];

  const rankingColumns = [
    { title: '排名', dataIndex: 'rank', key: 'rank', width: 60 },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '综合评分', dataIndex: 'score', key: 'score', render: (v: number) => <Tag color={v >= 90 ? 'green' : v >= 85 ? 'orange' : 'red'}>{v}</Tag> },
    { title: '解决率', dataIndex: 'resolveRate', key: 'resolveRate', render: (v: number) => `${v}%` },
    { title: '平均解决时长', dataIndex: 'avgTime', key: 'avgTime' },
  ];

  useEffect(() => {
    // 趋势图
    if (trendChartRef.current) {
      const chart = echarts.init(trendChartRef.current);
      chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['新增工单', '解决工单'] },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
          type: 'category',
          data: ['05-13', '05-14', '05-15', '05-16', '05-17', '05-18', '05-19', '05-20'],
        },
        yAxis: { type: 'value' },
        series: [
          { name: '新增工单', type: 'line', data: [8, 12, 6, 10, 9, 7, 11, 5], smooth: true, color: '#165DFF' },
          { name: '解决工单', type: 'line', data: [6, 9, 8, 7, 11, 10, 8, 9], smooth: true, color: '#00B42A' },
        ],
      });
      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, []);

  useEffect(() => {
    // 分布饼图
    if (pieChartRef.current) {
      const chart = echarts.init(pieChartRef.current);
      chart.setOption({
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', right: '5%', top: 'center' },
        series: [
          {
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            label: { show: false },
            data: [
              { value: 42, name: '缺陷', itemStyle: { color: '#F53F3F' } },
              { value: 28, name: '需求', itemStyle: { color: '#165DFF' } },
              { value: 18, name: '优化', itemStyle: { color: '#FF7D00' } },
              { value: 12, name: '咨询', itemStyle: { color: '#00B42A' } },
            ],
          },
        ],
      });
      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <Typography.Title heading={5} style={{ margin: 0 }}>质量看板</Typography.Title>
        <Space>
          <Select defaultValue="week" style={{ width: 120 }}>
            <Select.Option value="today">今日</Select.Option>
            <Select.Option value="week">本周</Select.Option>
            <Select.Option value="month">本月</Select.Option>
            <Select.Option value="quarter">本季度</Select.Option>
          </Select>
          <RangePicker style={{ width: 280 }} />
        </Space>
      </div>

      {/* 劣化预警 */}
      {degradationAlerts.length > 0 && (
        <Alert
          type="warning"
          icon={<IconExclamationCircle />}
          title="劣化预警"
          closable
          content={
            <div>
              {degradationAlerts.map((alert, idx) => (
                <div key={idx} style={{ marginBottom: 4 }}>
                  <strong>{alert.metric}</strong>：当前值 {alert.current}（阈值 {alert.threshold}），趋势{alert.trend}
                </div>
              ))}
            </div>
          }
          style={{ marginBottom: 16 }}
        />
      )}

      {/* 指标卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {metrics.map((item, index) => (
          <Col span={4} key={index}>
            <Card>
              <Statistic
                title={item.title}
                value={item.value}
                suffix={item.suffix}
                extra={
                  <span style={{ fontSize: 12, color: (item.title === '复发率' || item.title === '缺陷密度') ? (item.up ? '#F53F3F' : '#00B42A') : (item.up ? '#00B42A' : '#F53F3F') }}>
                    {item.up ? <IconArrowRise /> : <IconArrowFall />}
                    {Math.abs(item.trend)}%
                  </span>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 图表区域 */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={16}>
          <Card title="工单趋势">
            <div ref={trendChartRef} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="类型分布">
            <div ref={pieChartRef} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      {/* 部门排名 */}
      <Card title="部门质量排名">
        <Table
          columns={rankingColumns}
          data={departmentRanking}
          rowKey="rank"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default Quality;
