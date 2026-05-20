import React, { useEffect, useRef } from 'react';
import {
  Card,
  Typography,
  Grid,
  Statistic,
  Table,
  Space,
  Select,
  Tag,
  Progress,
} from '@arco-design/web-react';
import * as echarts from 'echarts';

const { Row, Col } = Grid;

const SLA: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  const stats = [
    { title: '整体达标率', value: 93.5, suffix: '%', color: '#00B42A' },
    { title: '平均响应时间', value: 18, suffix: '分钟', color: '#165DFF' },
    { title: '平均解决时间', value: 4.2, suffix: '小时', color: '#722ED1' },
    { title: '本月超时工单', value: 7, suffix: '件', color: '#F53F3F' },
  ];

  const departmentSLA = [
    { department: '基础架构组', total: 40, achieved: 39, rate: 97.5, avgResponse: '12min', avgResolve: '2.1h' },
    { department: '地图引擎组', total: 25, achieved: 24, rate: 96.0, avgResponse: '15min', avgResolve: '3.0h' },
    { department: '规划决策组', total: 30, achieved: 28, rate: 93.3, avgResponse: '20min', avgResolve: '3.8h' },
    { department: '车端系统组', total: 22, achieved: 20, rate: 90.9, avgResponse: '22min', avgResolve: '4.5h' },
    { department: '数据平台组', total: 18, achieved: 16, rate: 88.9, avgResponse: '25min', avgResolve: '5.2h' },
    { department: '感知算法组', total: 21, achieved: 18, rate: 85.7, avgResponse: '30min', avgResolve: '6.5h' },
  ];

  const columns = [
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '工单总量', dataIndex: 'total', key: 'total' },
    { title: '达标数', dataIndex: 'achieved', key: 'achieved' },
    {
      title: '达标率',
      dataIndex: 'rate',
      key: 'rate',
      render: (rate: number) => (
        <Space>
          <Progress percent={rate} size="small" style={{ width: 100 }} status={rate >= 90 ? 'success' : rate >= 80 ? 'warning' : 'error'} />
          <span>{rate}%</span>
        </Space>
      ),
    },
    { title: '平均响应', dataIndex: 'avgResponse', key: 'avgResponse' },
    { title: '平均解决', dataIndex: 'avgResolve', key: 'avgResolve' },
  ];

  useEffect(() => {
    if (chartRef.current) {
      const chart = echarts.init(chartRef.current);
      chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['达标率', '目标线'] },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
          type: 'category',
          data: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周', '第7周', '第8周'],
        },
        yAxis: { type: 'value', min: 80, max: 100, axisLabel: { formatter: '{value}%' } },
        series: [
          { name: '达标率', type: 'line', data: [91, 92, 90, 93, 94, 92, 95, 93.5], smooth: true, color: '#165DFF', areaStyle: { opacity: 0.1 } },
          { name: '目标线', type: 'line', data: [90, 90, 90, 90, 90, 90, 90, 90], lineStyle: { type: 'dashed' }, color: '#F53F3F' },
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
        <Typography.Title heading={5} style={{ margin: 0 }}>SLA 达标看板</Typography.Title>
        <Space>
          <Select defaultValue="month" style={{ width: 120 }}>
            <Select.Option value="week">本周</Select.Option>
            <Select.Option value="month">本月</Select.Option>
            <Select.Option value="quarter">本季度</Select.Option>
          </Select>
        </Space>
      </div>

      <Row gutter={16} style={{ marginBottom: 16 }}>
        {stats.map((item, index) => (
          <Col span={6} key={index}>
            <Card>
              <Statistic
                title={item.title}
                value={item.value}
                suffix={item.suffix}
                styleValue={{ color: item.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="SLA 达标趋势" style={{ marginBottom: 16 }}>
        <div ref={chartRef} style={{ height: 300 }} />
      </Card>

      <Card title="部门 SLA 达标情况">
        <Table
          columns={columns}
          data={departmentSLA}
          rowKey="department"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default SLA;
