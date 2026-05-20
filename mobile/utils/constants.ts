// 工单状态
export const STATUS_MAP: Record<string, { label: string; color: string; bgColor: string }> = {
  '待接收': { label: '待接收', color: '#8c8c8c', bgColor: '#f5f5f5' },
  '处理中': { label: '处理中', color: '#1677ff', bgColor: '#e6f4ff' },
  '已转单': { label: '已转单', color: '#722ed1', bgColor: '#f9f0ff' },
  '搁置中': { label: '搁置中', color: '#fa8c16', bgColor: '#fff7e6' },
  '待验证': { label: '待验证', color: '#13c2c2', bgColor: '#e6fffb' },
  '已关闭': { label: '已关闭', color: '#52c41a', bgColor: '#f6ffed' },
};

// 优先级
export const PRIORITY_MAP: Record<string, { label: string; color: string; bgColor: string }> = {
  'P0': { label: 'P0 紧急', color: '#ff4d4f', bgColor: '#fff2f0' },
  'P1': { label: 'P1 高', color: '#ff7a45', bgColor: '#fff7e6' },
  'P2': { label: 'P2 中', color: '#faad14', bgColor: '#fffbe6' },
  'P3': { label: 'P3 低', color: '#52c41a', bgColor: '#f6ffed' },
};

// 工单类型
export const TYPE_MAP: Record<string, { label: string; icon: string }> = {
  '缺陷': { label: '缺陷', icon: 'bug' },
  '需求': { label: '需求', icon: 'bulb' },
  '咨询': { label: '咨询', icon: 'question-circle' },
  '其他': { label: '其他', icon: 'more' },
};

// 工单来源
export const SOURCE_MAP: Record<string, string> = {
  '手动创建': '手动创建',
  '监管云同步': '监管云同步',
  'API': 'API',
};

// 状态流转操作
export const STATUS_ACTIONS: Record<string, Array<{ label: string; target: string; type: string }>> = {
  '待接收': [
    { label: '接单', target: '处理中', type: 'primary' },
  ],
  '处理中': [
    { label: '转单', target: '已转单', type: 'warning' },
    { label: '搁置', target: '搁置中', type: 'default' },
    { label: '提交验证', target: '待验证', type: 'primary' },
  ],
  '已转单': [
    { label: '接单', target: '处理中', type: 'primary' },
  ],
  '搁置中': [
    { label: '恢复处理', target: '处理中', type: 'primary' },
  ],
  '待验证': [
    { label: '确认关闭', target: '已关闭', type: 'success' },
    { label: '打回', target: '处理中', type: 'warning' },
  ],
  '已关闭': [
    { label: '重新打开', target: '待接收', type: 'danger' },
  ],
};
